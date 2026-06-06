import { useNavigate } from "react-router";

export const LoginPage = () => {

  const navigate = useNavigate();

  const handleAccountBtn = ()=>{
    navigate('/account');
  }

  return (
    <>
      <section className="bg-gray-50 border border-gray-300 h-[95vh] w-90 p-6 flex flex-col justify-start gap-y-8" >
        <section className="flex flex-col gap-y-4">
          <h1 className="text-3xl w-50 font-medium">Signin to your PopX account</h1>
          <p className="font-medium opacity-40 text-sm w-65">Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
        </section>

        <section className="flex flex-col gap-y-2">
          <label className="text-[12px] font-medium text-purple-500">Email Address</label>
          <input type="text" placeholder="Enter email address" className="border border-gray-300 p-2 rounded-lg text-sm mb-2"/>
          <label className="text-[12px] font-medium text-purple-500">Password</label>
          <input type="text" placeholder="Enter password" className="border border-gray-300 p-2 rounded-lg text-sm"/>

          <button onClick={handleAccountBtn} className="bg-purple-500 p-2 rounded-sm text-amber-50 mt-4 cursor-pointer font-semibold hover:bg-purple-600">Login</button>
        </section>
      </section>
    </>
  );
};
