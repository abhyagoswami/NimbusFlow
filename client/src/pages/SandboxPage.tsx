import { useParams } from "react-router";

export const SandboxPage = () => {
  const { id } = useParams<{ id: string }>();
  return <div className="space-y-6">Sandbox Page: {id}</div>;
};
