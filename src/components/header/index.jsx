import './header.css'

const Header = () => {

    return (
        <>
        <header className='header'>
            <container className='header_container'>
                <h1 className='header_title'>
                    IMC - CALC
                </h1>
                <h2 className='header_subtitle'> 
                    Descubra seu Índice de Massa Corporal
                </h2>
            </container>
        </header>
        </>
    )
}

export default Header;