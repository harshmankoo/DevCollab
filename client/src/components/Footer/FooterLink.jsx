function FooterLink({children}) {

    return(
    <>

        <p className="hover:text-white cursor-pointer transition-all duration-300">
            {children}
        </p>

    </>
    )
}
export default FooterLink;