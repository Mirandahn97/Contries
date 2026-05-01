import style from './CountryCard.module.scss'

export function CountryCard({countryData, modalDataSetter}) {

    return (
        // onClick bruger setModalCountryData til at opdatere dataen til modalen
        <div className={style.countryStyle} onClick={() => modalDataSetter(countryData)}>
            <p>{countryData.name}</p>
            <p>{countryData.emoji}</p>
        </div>
    )

}