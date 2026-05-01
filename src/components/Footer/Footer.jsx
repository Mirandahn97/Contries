import style from './Footer.module.scss'

export function Footer(){

    return(
        <>
        <div className={style.footer}>
            <p>Lavet af Miranda H. Nielsen</p>
           <a href="https://countries.trevorblades.com/graphql">Link til API'et</a>
        </div>
        </>
    )
}