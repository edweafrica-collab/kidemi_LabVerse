import React from 'react';
import Link from 'next/link';

const SignInPage = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden">
      <div className="absolute inset-0 z-0">
        <img
          alt="A colorful abstract background with whimsical shapes reminiscent of a science lab."
          className="h-full w-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbgsO0sDE28E9iR1Rpzn0FAY0Q4AuIFlzYYP300azGdNilARbduPeF2XNVwmMrAG6GL_l-sAJU1kwEonRvDJ3WoBDF5bPOX1s5Ud68teETuGU0GTLftmo7oj4yEMuM0gioDX1PnR-DgG79peU3lZeTJZ32jeyFoSi_sdT1b2Mal0LD6KwhYC8dYLCS6nRYoNAVTT0f3xDFuJsbqE9PhibzIA9_g5gHDcFW5hLZ1dzM84MR0OQM8CIR8n_p5Kv0YR_l8u3cD95xBfg"
        />
        <div className="absolute inset-0 bg-background-light/80 dark:bg-background-dark/90 backdrop-blur-sm"></div>
      </div>
      <div className="relative layout-container flex h-full grow flex-col items-center justify-center p-4 sm:p-6 md:p-8">
        <main className="flex w-full max-w-md flex-col items-center rounded-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg shadow-2xl overflow-hidden">
          <header className="flex w-full items-center justify-center gap-4 whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-700 px-6 py-6 sm:px-10">
            <div className="size-8 text-primary">
              <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.001 2.003c-5.517 0-9.994 4.478-9.994 9.994 0 5.517 4.477 9.994 9.994 9.994 5.517 0 9.994-4.477 9.994-9.994 0-5.516-4.477-9.994-9.994-9.994Zm0 18.32c-4.595 0-8.327-3.732-8.327-8.327 0-4.595 3.732-8.327 8.327-8.327 4.595 0 8.327 3.732 8.327 8.327 0 4.595-3.732 8.327-8.327-8.327Zm0-3.322a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-.405-10.493-2.11 6.843a.75.75 0 1 0 1.439.443l.483-1.566h2.724l.483 1.566a.75.75 0 1 0 1.44-.443l-2.11-6.843a.75.75 0 0 0-1.44 0Zm-.25 4.314L12 8.28l.655 2.122h-1.31Z"></path>
              </svg>
            </div>
            <h2 className="text-slate-900 dark:text-white text-2xl font-bold leading-tight tracking-tight">Virtual Lab</h2>
          </header>
          <div className="w-full p-6 sm:p-8">
            <div className="tabs-container">
              <div className="flex border-b border-slate-200 dark:border-slate-700 justify-between">
                <Link className="flex flex-col items-center justify-center border-b-[3px] border-b-primary text-slate-900 dark:text-white pb-3 pt-1 flex-1" href="/teacher-dashboard">
                  <p className="text-sm font-bold leading-normal tracking-[0.015em]">Sign In</p>
                </Link>
                <Link className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-slate-500 dark:text-slate-400 pb-3 pt-1 flex-1" href="#">
                  <p className="text-sm font-bold leading-normal tracking-[0.015em]">Create Account</p>
                </Link>
              </div>
            </div>
            <div className="text-center pt-8 pb-4">
              <h1 className="text-slate-900 dark:text-white tracking-tight text-3xl font-bold leading-tight">Welcome Back!</h1>
              <p className="text-slate-600 dark:text-slate-400 text-base font-normal leading-normal pt-2">Please enter your details to sign in.</p>
            </div>
            <form className="flex flex-col gap-4">
              <div className="flex flex-col">
                <label className="text-slate-800 dark:text-slate-200 text-base font-medium leading-normal pb-2" htmlFor="email">Username or Email</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500">person</span>
                  <input
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border-none bg-slate-100 dark:bg-slate-800 focus:border-none h-14 placeholder:text-slate-400 dark:placeholder:text-slate-500 pl-12 p-4 text-base font-normal leading-normal"
                    id="email"
                    placeholder="Enter your username or email"
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <label className="text-slate-800 dark:text-slate-200 text-base font-medium leading-normal pb-2" htmlFor="password">Password</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500">lock</span>
                  <input
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border-none bg-slate-100 dark:bg-slate-800 focus:border-none h-14 placeholder:text-slate-400 dark:placeholder:text-slate-500 pl-12 p-4 text-base font-normal leading-normal"
                    id="password"
                    placeholder="Enter your password"
                    type="password"
                  />
                </div>
                <Link className="text-primary text-sm font-medium leading-normal self-end pt-2 hover:underline" href="#">Forgot Password?</Link>
              </div>
              <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 bg-primary text-white gap-2 text-base font-bold leading-normal tracking-[0.015em] mt-4 hover:bg-primary/90 transition-colors">Sign In</button>
            </form>
            <div className="flex items-center gap-4 py-6">
              <hr className="flex-1 border-t border-slate-200 dark:border-slate-700" />
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Or sign in with</p>
              <hr className="flex-1 border-t border-slate-200 dark:border-slate-700" />
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-3 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                <svg className="size-5" height="100" viewBox="0 0 48 48" width="100" x="0px" xmlns="http://www.w3.org/2000/svg" y="0px">
                  <path d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" fill="#FFC107"></path>
                  <path d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" fill="#FF3D00"></path>
                  <path d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.617-3.276-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" fill="#4CAF50"></path>
                  <path d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C44.577,34.131,48,27.455,48,20C48,17.341,47.862,14.65,47.611,12.083L43.611,20.083z" fill="#1976D2"></path>
                </svg>
                <span className="text-sm font-semibold">Sign in with Google</span>
              </button>
              <button className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-3 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                <svg className="size-5" fill="#00a3e0" viewBox="0 0 2500 2500" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1612.553,2343.277c-33.36,15.93-68.966,23.896-106.818,23.896c-112.355,0-207.285-46.035-284.789-138.106 c-77.504-92.071-116.256-215.174-116.256-369.31c0-155.26,38.752-278.363,116.256-369.31 c77.504-90.947,172.434-136.42,284.789-136.42c37.852,0,73.458,7.965,106.818,23.896V2343.277z"></path>
                  <path d="M1250,0C559.636,0,0,559.636,0,1250s559.636,1250,1250,1250s1250-559.636,1250-1250S1940.364,0,1250,0z M1722.99,1499.043c0,216.3-54.298,393.842-162.894,532.627c-108.596,138.785-254.08,208.178-436.452,208.178c-182.373,0-327.856-69.392-436.452-208.178c-108.596-138.785-162.894-316.327-162.894-532.627V936.426h1198.69V1499.043z"></path>
                </svg>
                <span className="text-sm font-semibold">Sign in with Clever</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SignInPage;
