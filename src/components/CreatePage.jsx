import { useNavigate } from "react-router";

export const CreatePage = () => {

  const navigate = useNavigate();

  const handleAccountBtn = ()=>{
    navigate('/account');
  }

  return (
    <>
      <section className="bg-gray-50 border border-gray-300 h-[95vh] w-90 p-6 flex flex-col justify-start gap-y-8">
        <section className="flex gap-y-4 items-center">
          <h1 className="text-3xl w-50 font-medium">
            Create your PopX account
          </h1>
          <div className="bg-amber-400 h-8 w-8 rounded-2xl flex justify-center items-center">
            <span className="text-amber-50">1</span>
          </div>
        </section>

        <section className="w-full h-full flex flex-col justify-between">
          <section className="flex flex-col gap-y-2">
            <label className="text-[12px] font-medium text-purple-500">
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="border border-gray-300 p-2 rounded-lg text-sm mb-2"
            />
            <label className="text-[12px] font-medium text-purple-500">
              Phone number <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter your phone number"
              className="border border-gray-300 p-2 rounded-lg text-sm"
            />
            <label className="text-[12px] font-medium text-purple-500">
              Email-address <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter email address"
              className="border border-gray-300 p-2 rounded-lg text-sm"
            />
            <label className="text-[12px] font-medium text-purple-500">
              Password <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter password"
              className="border border-gray-300 p-2 rounded-lg text-sm"
            />
            <label className="text-[12px] font-medium text-purple-500">
              Company name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter your company name"
              className="border border-gray-300 p-2 rounded-lg text-sm"
            />
            <label className="text-[12px] mt-2">Are you an Agency? <span className="text-red-600">*</span></label>

            <div className="flex items-center gap-x-4">
              <label className="text-[12px] flex items-center gap-x-1">
                {" "}
                <input type="radio" /> Yes
              </label>
              <label className="text-[12px] flex items-center gap-x-1">
                {" "}
                <input type="radio" /> No
              </label>
            </div>
          </section>
          <button onClick={handleAccountBtn} className="w-full text-sm bg-purple-500 p-2 rounded-sm text-amber-50 cursor-pointer font-semibold hover:bg-purple-600">
            Create Account
          </button>
        </section>
      </section>
    </>
  );
};
