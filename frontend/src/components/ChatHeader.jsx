import { X, Trash2 } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

const ChatHeader = ({ selectedUser, onDeleteChat, onCloseChat }) => {
  const { onlineUsers } = useAuthStore();

  if (!selectedUser) return null;

  return (
    <div className="p-2.5 border-b border-base-300">
      <div className="flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="size-10 rounded-full relative">
              <img
                src={selectedUser.profilePic || "/avatar.png"}
                alt={selectedUser.fullName}
              />
            </div>
          </div>

          <div>
            <h3 className="font-medium">{selectedUser.fullName}</h3>
            <p className="text-sm text-base-content/70">
              {onlineUsers.includes(selectedUser._id) ? "Online" : "Offline"}
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <button
            onClick={onDeleteChat}
            className="text-red-500 hover:text-red-600"
            title="Delete chat"
          >
            <Trash2 size={18} />
          </button>

          <button onClick={onCloseChat} title="Close chat">
            <X size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;
