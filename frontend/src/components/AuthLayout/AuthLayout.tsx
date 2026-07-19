import './AuthLayout.css'

type AuthLayoutProps = {
    title: string;
    description: string;
    children: React.ReactNode;
    logo?: React.ReactNode;
};

function AuthLayout( { title, description, children, logo }: AuthLayoutProps) {
    return (
        <main className='auth-layout'>
            <section className='auth-layout-left'>

            </section>

            <section className='auth-layout-right'>
                <div className='auth-content'>
                    <header className='auth-layout-header'>
                        {logo && (
                            <div className='auth-layout-logo'>
                                {logo}
                            </div>
                        )}
                        <h1>{title}</h1>
                        <p>{description}</p>
                    </header>
                
                {children}
                </div>
                
            </section>
        </main>
    )
}

export default AuthLayout;