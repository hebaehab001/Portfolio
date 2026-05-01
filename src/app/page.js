import Image from "next/image";

export default function Home() {
  return (
    <div className="h-screen flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 gap-5 text-center w-full max-w-3xl flex-col items-center justify-center py-32 px-16 bg-white dark:bg-black ">
          <h1 className=" text-5xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Welcome to my portfolio! 
          </h1>
          <p className=" text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            I am a software engineer with a passion for building web applications and learning new technologies.
          </p>
      </main>
    </div>
  );
}
