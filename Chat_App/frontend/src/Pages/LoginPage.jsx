import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
// import BorderAnimatedContainer from "../components/BorderAnimatedContainer";
import { MessageCircleIcon, MailIcon, LoaderIcon, LockIcon } from "lucide-react";
import { Link } from "react-router";

function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { login, isLoggingIn } = useAuthStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(formData);
  };
  return (
   <div className="w-full min-h-screen bg-[#111B21] flex items-center justify-center p-4 overflow-hidden">
  <div className="relative w-full max-w-6xl h-[750px] rounded-2xl overflow-hidden shadow-xl bg-[#0B141A]">

    <div className="w-full flex flex-col md:flex-row h-full">

      {/* LEFT - LOGIN FORM */}
      <div className="md:w-1/2 p-10 flex items-center justify-center bg-[#111B21] border-r border-white/10">

        <div className="w-full max-w-md">

          {/* WhatsApp Style Heading */}
          <div className="text-center mb-8">
            <MessageCircleIcon className="w-12 h-12 mx-auto text-[#25D366]" />
            <h2 className="text-3xl font-bold text-white mt-4">
              WhatsChat
            </h2>
            <p className="text-[#8696A0] mt-2">
              Log in to stay connected with your people
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* EMAIL */}
            <div>
              <label className="text-[#8696A0] text-sm mb-1 block">Email</label>
              <div className="relative">
                <MailIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-[#8696A0]" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#1F2C33] text-white rounded-lg pl-10 pr-4 py-3 outline-none border border-transparent focus:border-[#25D366] transition"
                  placeholder="johndoe@gmail.com"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-[#8696A0] text-sm mb-1 block">Password</label>
              <div className="relative">
                <LockIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-[#8696A0]" />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full bg-[#1F2C33] text-white rounded-lg pl-10 pr-4 py-3 outline-none border border-transparent focus:border-[#25D366] transition"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-[#25D366] hover:bg-[#1ebe5a] text-[#111B21] font-semibold py-3 rounded-lg transition flex items-center justify-center"
            >
              {isLoggingIn ? (
                <LoaderIcon className="w-6 h-6 animate-spin" />
              ) : (
                "Log In"
              )}
            </button>
          </form>

          {/* LINK */}
          <div className="mt-6 text-center">
            <Link to="/signup" className="text-[#25D366] hover:underline">
              Don’t have an account? Sign up
            </Link>
          </div>

        </div>
      </div>

      {/* RIGHT - WhatsApp Style Illustration */}
      <div className="hidden md:flex md:w-1/2 items-center justify-center relative bg-[#0B141A]">

        {/* Wallpaper */}
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "url('/whatsapp-pattern.png')",
            backgroundSize: "400px",
            backgroundRepeat: "repeat"
          }}
        />

        {/* Content */}
        <div className="relative max-w-md text-center">
          <img
            src="/login.png"
            className="w-full object-contain"
            alt="Chat illustration"
          />

          <h3 className="text-2xl font-semibold text-white mt-6">
            Simple, Secure Messaging
          </h3>

          <p className="text-[#8696A0] mt-2">
            Chat freely with friends and family anytime
          </p>

          <div className="mt-6 flex justify-center gap-3 flex-wrap">
            <span className="px-4 py-1 rounded-full text-sm bg-[#1F2C33] text-[#25D366] border border-[#25D366]/40">
              Free
            </span>

            <span className="px-4 py-1 rounded-full text-sm bg-[#1F2C33] text-[#25D366] border border-[#25D366]/40">
              Secure
            </span>

            <span className="px-4 py-1 rounded-full text-sm bg-[#1F2C33] text-[#25D366] border border-[#25D366]/40">
              Private
            </span>
          </div>
        </div>

      </div>

    </div>
  </div>
</div>

  );
}
export default LoginPage;