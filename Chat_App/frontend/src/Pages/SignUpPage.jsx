import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import BorderAnimatedContainer from "../components/BorderAnimatedContainer";
import { MessageCircleIcon, LockIcon, MailIcon, UserIcon, LoaderIcon } from "lucide-react";
import { Link } from "react-router";

function SignUpPage() {
  const [formData, setFormData] = useState({ fullName: "", email: "", password: "" });
  const { signup, isSigningUp } = useAuthStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    signup(formData);
  };

  return (
  <div className="w-full min-h-screen bg-[#111B21] flex items-center justify-center p-4">
  <div className="relative w-full max-w-6xl md:h-[800px] h-[650px] rounded-2xl overflow-hidden shadow-xl bg-[#0B141A]">

    <BorderAnimatedContainer>
      <div className="w-full flex flex-col md:flex-row h-full">

        {/* LEFT - SIGNUP FORM */}
        <div className="md:w-1/2 p-8 flex items-center justify-center bg-[#111B21] border-r border-white/10">

          <div className="w-full max-w-md">

            {/* HEADER */}
            <div className="text-center mb-8">
              <MessageCircleIcon className="w-12 h-12 mx-auto text-[#25D366]" />
              <h2 className="text-3xl font-bold text-white mt-3">
                Create Your Account
              </h2>
              <p className="text-[#8696A0] mt-1">
                Join and start chatting instantly
              </p>
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* FULL NAME */}
              <div>
                <label className="text-[#8696A0] text-sm mb-1 block">Full Name</label>
                <div className="relative">
                  <UserIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-[#8696A0]" />
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-[#1F2C33] text-white rounded-lg pl-10 pr-4 py-3 outline-none border border-transparent focus:border-[#25D366] transition"
                    placeholder="John Doe"
                  />
                </div>
              </div>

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
                    placeholder="Create a strong password"
                  />
                </div>
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={isSigningUp}
                className="w-full bg-[#25D366] hover:bg-[#1ebe5a] text-[#111B21] font-semibold py-3 rounded-lg transition flex items-center justify-center"
              >
                {isSigningUp ? (
                  <LoaderIcon className="w-6 h-6 animate-spin" />
                ) : (
                  "Create Account"
                )}
              </button>
            </form>

            {/* FOOTER LINK */}
            <div className="mt-6 text-center">
              <Link to="/login" className="text-[#25D366] hover:underline">
                Already have an account? Log In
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
              backgroundSize: '400px',
              backgroundRepeat: 'repeat'
            }}
          />

          <div className="relative max-w-md text-center">
            <img
              src="/signup.png"
              alt="signup illustration"
              className="w-full h-auto object-contain"
            />

            <h3 className="text-2xl font-semibold text-white mt-6">
              Welcome to WhatsChat
            </h3>

            <p className="text-[#8696A0] mt-2">
              Fast • Secure • Private
            </p>

            <div className="mt-6 flex justify-center gap-3 flex-wrap">
              <span className="px-4 py-1 rounded-full text-sm bg-[#1F2C33] text-[#25D366] border border-[#25D366]/40">
                Free
              </span>

              <span className="px-4 py-1 rounded-full text-sm bg-[#1F2C33] text-[#25D366] border border-[#25D366]/40">
                Easy Setup
              </span>

              <span className="px-4 py-1 rounded-full text-sm bg-[#1F2C33] text-[#25D366] border border-[#25D366]/40">
                Private
              </span>
            </div>
          </div>
        </div>

      </div>
    </BorderAnimatedContainer>
  </div>
</div>

  );
}
export default SignUpPage;