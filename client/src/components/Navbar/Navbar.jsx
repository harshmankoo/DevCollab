function Navbar (){
    return (
        <>
            <div className="h-16 bg-[#0b0f17] text-white flex items-center justify-between px-6 border border-b border-white/10  ">
                {/* leftside */}
               <div>
                <h1 className="text-lg font-semibold">DashBoard</h1>
               </div>

               {/* rightside */}
            <div  className="flex item-center gap-3">
                <span className="text-sm text-gray-400 ">HARSHDEEEP SINGH</span>

                <div className="h-6 w-6 rounded-lg bg-blue-500 flex item-center justify-center ">H</div>
            </div>

            </div>
        </>
    )
}
export default Navbar