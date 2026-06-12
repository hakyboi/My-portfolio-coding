export function Project() {
   return (
      <section className="project-shell relative mx-auto max-w-6xl px-6 py-10 rounded-[2rem] overflow-hidden shadow-[0_30px_80px_-45px_rgba(59,130,246,0.8)]">
         <div className="project-blend absolute inset-0" />
         <div className="relative z-10">
            <h1 className="text-4xl font-semibold text-slate-100 mb-8">
               Projects
            </h1>      
            <div className="overflow-hidden rounded-[1.75rem] border border-white/10 shadow-xl backdrop-blur-xl">
               <table className="min-w-full table-fixed divide-y divide-slate-700 bg-slate-950/70 text-left text-sm text-slate-200">
                  <thead className="bg-slate-900/80 text-slate-100">
                     <tr>
                        <th className="w-1/2 px-6 py-4 font-medium uppercase tracking-wide">
                           Project Name
                        </th>
                        <th className="w-1/4 px-6 py-4 font-medium uppercase tracking-wide">
                           Finished Date
                        </th>
                        <th className="w-1/4 px-6 py-4 font-medium uppercase tracking-wide">
                           Topic
                        </th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                     <tr className="project-row">
                        <td className="px-6 py-5">Poker</td>
                        <td className="px-6 py-5">When I was young</td>
                        <td className="px-6 py-5">Web Development</td>
                     </tr>
                     <tr className="project-row">
                        <td className="px-6 py-5">Hit Radiant</td>
                        <td className="px-6 py-5">Before I was born</td>
                        <td className="px-6 py-5">Productive homework</td>
                     </tr>
                     <tr className="project-row">
                        <td className="px-6 py-5">Portfolio</td>
                        <td className="px-6 py-5">Today</td>
                        <td className="px-6 py-5">Personal site</td>
                     </tr>
                     <tr className="project-row">
                        <td className="px-6 py-5">Built a PC in Minecraft</td>
                        <td className="px-6 py-5">Long time ago</td>
                        <td className="px-6 py-5">Being cool</td>
                     </tr>
                     <tr className="project-row">
                        <td className="px-6 py-5"><a href="https://www.microsoft.com" target="_blank" rel="noopener noreferrer">Made Microsoft</a></td>
                        <td className="px-6 py-5">April 4, 1975</td>
                        <td className="px-6 py-5">Was bored</td>
                     </tr>
                     <tr className="project-row">
                        <td className="px-6 py-5"><a href="https://calculator.com/" target="_blank" rel="noopener noreferrer">Made a cheating tool</a></td>
                        <td className="px-6 py-5">Long time ago</td>
                        <td className="px-6 py-5">Cheating tool</td>
                     </tr>
                     <tr className="project-row">
                        <td className="px-6 py-5"><a href="https://www.calculator.net/bmi-calculator.html" target="_blank" rel="noopener noreferrer">Some goofy game</a></td>
                        <td className="px-6 py-5">Long time ago</td>
                        <td className="px-6 py-5">IDK why</td>
                     </tr>
                     <tr className="project-row">
                        <td className="px-6 py-5"><a href="https://super-tuff-monkeys.joshuaguan0909.workers.dev/" target="_blank" rel="noopener noreferrer">Made a rip-off Cookie Clicker</a></td>
                        
                        <td className="px-6 py-5">I forgor</td>
                        <td className="px-6 py-5">IDK</td>
                     </tr>
                     <tr className="project-row">
                        <td className="px-6 py-5">built a device that found the one piece</td>
                        <td className="px-6 py-5">2367</td>
                        <td className="px-6 py-5">PRO</td>
                     </tr>
                  </tbody>
               </table>
            </div>
         </div>
      </section>
   );
}