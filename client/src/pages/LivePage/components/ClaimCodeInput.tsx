import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";

type ClaimCodeProps = {
  value: string;
  onChange: (next: string) => void;
  maxLength?: number;
  onSubmit?: () => void;
};

export const ClaimCodeInput: React.FC<ClaimCodeProps> = ({
  value,
  onChange,
  maxLength = 6,
  onSubmit,
}) => (
  <InputOTP
    value={value}
    onChange={onChange}
    onComplete={onSubmit}
    maxLength={maxLength}
    className="w-full"
  >
    <InputOTPGroup>
      <InputOTPSlot index={0} className="rounded-lg border-2" />
      <InputOTPSlot index={1} className="rounded-lg border-2" />
      <InputOTPSlot index={2} className="rounded-lg border-2" />
    </InputOTPGroup>

    <InputOTPSeparator className="mx-3 shrink-0" />

    <InputOTPGroup>
      <InputOTPSlot index={3} className="rounded-lg border-2" />
      <InputOTPSlot index={4} className="rounded-lg border-2" />
      <InputOTPSlot index={5} className="rounded-lg border-2" />
    </InputOTPGroup>
  </InputOTP>
);
