import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CiCircleCheck } from "react-icons/ci";

const BookingSuccess = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/");
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center p-6 font-geist">
      <div className="max-w-md w-full bg-white rounded-[40px] shadow-2xl p-12 text-center border border-zinc-100 animate-scale-up">
        {/* Animated Tick Icon */}
        <div className="relative mx-auto w-32 h-32 mb-8">
          <div className="absolute inset-0 bg-amber-500/10 rounded-full animate-ping"></div>
          <div className="relative bg-amber-600 rounded-full w-full h-full flex items-center justify-center shadow-lg shadow-amber-200">
            <CiCircleCheck size={80} className="text-white" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Booking <span className="text-amber-600">Confirmed!</span>
        </h1>
        
        <p className="text-gray-500 leading-relaxed mb-10">
          Your reservation has been successfully processed. A confirmation email with all the details has been sent to your inbox.
        </p>

        <div className="space-y-6">
          <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-amber-600 rounded-full transition-all duration-[5000ms] ease-linear w-full"
              style={{ width: '0%', animation: 'progress 5s linear forwards' }}
            ></div>
          </div>
          
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">
            Redirecting to Home in 5 seconds...
          </p>
        </div>

        <button 
          onClick={() => navigate("/")}
          className="mt-12 w-full py-4 bg-zinc-900 text-white font-bold rounded-2xl hover:bg-zinc-800 transition-all active:scale-95"
        >
          Return to Home Now
        </button>
      </div>

      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default BookingSuccess;
