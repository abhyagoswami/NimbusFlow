export const ComingSoon = ({
  message,
  closeDialog,
  // handleFn, --- IGNORE FOR NOW ---
}: {
  message: string;
  closeDialog: () => void;
  handleFn?: () => void;
}) => {
  return (
    <div className="py-4">
      <p>{message}</p>
      <div className="flex justify-end gap-2 mt-4">
        <button onClick={closeDialog}>Close</button>
      </div>
    </div>
  );
};
