import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { LogOut, MessageSquare, Settings, User, MessageCircle } from "lucide-react";  //for logo and icon like--qucickchat logoallover the project

const Navbar = () => {
  const { logout, authUser } = useAuthStore();

  return (
    <header className="fixed top-0 z-50 w-full border-b border-base-300 bg-base-100/80 backdrop-blur-lg">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">

          {/* LEFT – LOGO */}
       <Link to="/" className="flex items-center gap-3 group">
  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition">
<MessageCircle className="h-5 w-5 text-primary" />

  </div>

  <span className="text-xl font-bold tracking-tight">
    <span className="text-base-content">Quick</span>
    <span className="text-primary">Chat</span>
  </span>
</Link>


          {/* RIGHT – ACTIONS */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* SETTINGS */}
            <Link
              to="/settings"
              className="btn btn-sm btn-ghost gap-2 hover:bg-base-200"
            >
              <Settings className="h-4 w-4" />
              <span className="hidden sm:inline">Settings</span>
            </Link>

            {authUser && (
              <>
                {/* PROFILE */}
                <Link
                  to="/profile"
                  className="btn btn-sm btn-ghost gap-2 hover:bg-base-200"
                >
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">Profile</span>
                </Link>

                {/* LOGOUT */}
                <button
                  onClick={logout}
                  className="btn btn-sm btn-error btn-outline gap-2 hover:text-white"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};

export default Navbar;
