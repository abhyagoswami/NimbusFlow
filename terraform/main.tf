terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

variable "region" {
  type        = string
  description = "AWS region"
  default     = "ap-southeast-2"
}

provider "aws" {
  region                   = var.region
  shared_credentials_files = ["./.credentials"]
  default_tags {
    tags = { Project = "NimbusFlow" }
  }
}

data "aws_vpc" "default" {
  default = true
}

## Resolve a recent Amazon Linux 2 AMI for x86_64 in the region
data "aws_ami" "al2" {
  most_recent = true
  owners      = ["137112412989"] # Amazon

  filter {
    name   = "name"
    values = ["amzn2-ami-hvm-*-x86_64-gp2"]
  }

  filter {
    name   = "architecture"
    values = ["x86_64"]
  }
}

#####################
# ECR repository
#####################
resource "aws_ecr_repository" "nimbusflow" {
  name                 = "nimbusflow"
  force_delete        = true
  image_tag_mutability = "MUTABLE"
  image_scanning_configuration { scan_on_push = true }
}

#####################
# IAM: allow EC2 to pull from ECR
#####################
data "aws_iam_policy_document" "ec2_assume_role" {
  statement {
    effect  = "Allow"
    actions = ["sts:AssumeRole"]

    principals {
      type        = "Service"
      identifiers = ["ec2.amazonaws.com"]
    }
  }
}

resource "aws_iam_role" "ec2_ecr_pull" {
  name               = "ec2-ecr-pull-role"
  assume_role_policy = data.aws_iam_policy_document.ec2_assume_role.json
}

resource "aws_iam_role_policy_attachment" "ecr_readonly" {
  role       = aws_iam_role.ec2_ecr_pull.name
  policy_arn = "arn:aws:iam::aws:policy/AmazonEC2ContainerRegistryReadOnly"
}

resource "aws_iam_instance_profile" "ec2_ecr_pull" {
  name = "ec2-ecr-pull-profile"
  role = aws_iam_role.ec2_ecr_pull.name
}

#####################
# EC2 instance (add user_data + profile)
#####################
variable "instance_type" {
  type        = string
  description = "EC2 instance type"
  default     = "t3.micro"
}

resource "aws_instance" "nimbusflow_server" {
  ami           = data.aws_ami.al2.id
  instance_type = var.instance_type

  vpc_security_group_ids = [aws_security_group.nimbusflow_server.id]

  iam_instance_profile = aws_iam_instance_profile.ec2_ecr_pull.name

  user_data = templatefile("${path.module}/user-data.sh.tpl", {
    app_image      = "${aws_ecr_repository.nimbusflow.repository_url}:app-${var.image_tag}"
    db_image       = "${aws_ecr_repository.nimbusflow.repository_url}:db-${var.image_tag}"
    env_contents   = file("${path.module}/.env.production")
    host_port      = var.host_port
    container_port = var.container_port
    region         = var.region
    registry_host  = split("/", aws_ecr_repository.nimbusflow.repository_url)[0]
  })

  tags = { Name = "Nimbusflow-server" }
}

resource "aws_eip" "nimbusflow_eip" {
  domain = "vpc"

  lifecycle {
    prevent_destroy = true
  }
}

resource "aws_eip_association" "nimbusflow" {
  allocation_id = aws_eip.nimbusflow_eip.id
  instance_id   = aws_instance.nimbusflow_server.id
}

######################
# Security groups
######################
variable "host_port" {
  type        = number
  description = "EC2 host port for the API"
  default     = 80
}

variable "container_port" {
  type        = number
  description = "Container port for the API"
  default     = 3000
}

variable "image_tag" {
  type        = string
  description = "ECR image tag to deploy"
  default     = "latest"
}

variable "ssh_ingress_cidr" {
  type        = string
  description = "CIDR allowed for SSH (port 22)"
  default     = "0.0.0.0/0"
}

resource "aws_security_group" "nimbusflow_server" {
  name        = "nimbusflow-server-sg"
  description = "NimbusFlow HTTP access"
  vpc_id      = data.aws_vpc.default.id

  ingress {
    from_port   = var.host_port
    to_port     = var.host_port
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

#####################
# Helpful output
#####################
output "ecr_repository_url" {
  value       = aws_ecr_repository.nimbusflow.repository_url
  description = "ECR repository URL"
}

output "public_ip" {
  value       = aws_eip.nimbusflow_eip.public_ip
  description = "Elastic IP of the EC2 instance"
}
