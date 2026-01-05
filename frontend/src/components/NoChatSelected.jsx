import { MessageSquare, MessageCircle } from "lucide-react";

const NoChatSelected = () => {
  return (
    <div className="flex flex-1 items-center justify-center px-4 sm:px-8 bg-gradient-to-br from-base-100 to-base-200">
      
      <div className="w-full max-w-md rounded-2xl bg-base-100/80 backdrop-blur-xl shadow-xl p-8 text-center space-y-6">

        {/* ICON */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-primary/10 flex items-center justify-center animate-pulse">
            <MessageCircle className="h-5 w-5 text-primary" />
            </div>

            {/* Glow */}
            <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-xl opacity-40" />
          </div>
        </div>

        {/* TEXT */}
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold">
            Start a Conversation
          </h2>
          <p className="text-sm sm:text-base text-base-content/60">
            Select a chat from the sidebar to begin messaging instantly.
          </p>
        </div>

        {/* HINT */}
        <div className="text-xs sm:text-sm text-base-content/40">
          💬 Your messages appear here
        </div>
      </div>
    </div>
  );
};

export default NoChatSelected;
