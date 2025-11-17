import { useModalConfirmStore } from "../../stores/ModalConfirmStore";

const ModalConfirm = () => {
  const { isOpen, title, message, onConfirm, closeModal } =
    useModalConfirmStore();

  return (
    isOpen && (
      <div className="fixed inset-0 bg-[rgba(0,0,0,0.5)] bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-4 w-80 shadow-lg">
          {title && <h2 className="text-lg font-bold mb-4">{title}</h2>}
          <p className="mb-4 mt-2">{message}</p>
          <div className="flex justify-end gap-2">
            <button
              className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400 hover:cursor-pointer "
              onClick={closeModal}
            >
              Hủy
            </button>
            <button
              className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600 hover:cursor-pointer"
              onClick={() => {
                if (onConfirm) {
                  onConfirm();
                }
                closeModal();
              }}
            >
              Xác nhận
            </button>
          </div>
        </div>
      </div>
    )
  );
};

export default ModalConfirm;
