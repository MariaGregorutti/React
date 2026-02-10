import css from './Header.module.css'

export default function Header(){
    return(
        <header>
            <div className="container">
                <div className="row">
                    <div className="col-md-12 ">
                        <nav className="navbar">
                            <div className="container-fluid">
                                <a className="navbar-brand" href="#">
                                    <img src="/logo.png" alt="Logo" width="180"
                                         height="35" className="d-inline-block"/>
                                </a>
                                <ul className="nav justify-content-end">
                                    <li className="nav-item">
                                        <a className={css.a + ' nav-link'} href="#">Catálogo</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className={css.a + ' nav-link'} href="#">Lançamentos</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className={css.a + ' nav-link'} href="#">Mais Vendidos</a>
                                    </li>
                                    <button className={ css.botao }>
                                        Login Admin
                                    </button>
                                </ul>
                            </div>
                        </nav>

                    </div>
                </div>

            </div>
        </header>
    )
}