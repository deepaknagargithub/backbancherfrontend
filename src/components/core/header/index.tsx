//Assets
// import eicherLogo from "@/assets/images/Eicher_Logo.png";
// import spineLogo from "@/assets/images/spine_logo.png";

const Header = () => {
  return (
    <section className="flex justify-between items-center w-full h-[7dvh] px-18 lg:justify-center bg-white">
      <div className="h-8">
        {/* <img src={eicherLogo} alt="" className="h-full" /> Left logo */}
      </div>
      <div className="h-8 lg:hidden">
        {/* <img src={spineLogo} alt="" className="h-full" /> Right logo */}
      </div>
    </section>
  );
};

export default Header;
