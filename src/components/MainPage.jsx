import { useNavigate } from "react-router";

export const MainPage = () => {
  const navigate = useNavigate();

  const handleLoginBtn = ()=>{
    navigate('/login')
  }

  const handleCreateBtn = ()=>{
    navigate('/create')
  }

  return (
    <>
      <section className="bg-gray-50 border border-gray-300 h-[95vh] w-90 p-6 flex flex-col justify-end items-center gap-y-8">
        <section>
          <h1 className="text-2xl font-bold mb-2">Welcome to PopX</h1>
          <p className="font-medium opacity-40 text-sm">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
          </p>
        </section>

        <section className="flex flex-col gap-y-2 w-full">
          <button onClick={handleCreateBtn} className="bg-indigo-600 p-2 rounded-lg font-medium text-[13px] py-2.5 px-4 text-amber-50 cursor-pointer hover:bg-indigo-500">
            Create Account
          </button>
          <button onClick={handleLoginBtn} className="bg-purple-300 p-2 rounded-lg font-medium text-[13px] py-2.5 px-4 cursor-pointer hover:bg-purple-200">
            Already Registered? Login
          </button>
        </section>
      </section>
    </>
  );
};
