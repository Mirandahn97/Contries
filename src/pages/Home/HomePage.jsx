import { useEffect, useState } from "react";
import { Footer } from "../../components/Footer/Footer";
import request from "graphql-request";
import { continentQuery } from "../../../continentQuery.js";
import { CountryCard} from "../../components/CountryCard/CountryCard.jsx";
import { CountryModal } from "../../components/CountryModal/CountryModal.jsx";
import style from './HomePage.module.scss'


export function HomePage() {
    //Modal
    const [data, setData] = useState()
    const [modalCountryData, setModalCountryData] = useState()

    console.log(modalCountryData)

    useEffect(() => {
        async function getCountries(){
            const url = "https://countries.trevorblades.com/graphql";
            const result = await request(url, continentQuery)
            setData(result)
        }
        getCountries()
    }, [])

   if(data) {console.log("data", data)}

    return (
        <>
        {/* ContryModal med propdrilling */}
            <CountryModal 
             CountryData={modalCountryData}
             setCountryData={setModalCountryData}
             ></CountryModal>
                    <div className={style.countrieStyle}>
            {data && data.continents.map(continent => 
                continent.countries.map(country => (
                    // ContryCard (modalDataSetter er propdrilling)
                    <CountryCard 
                    key={country.code} 
                    countryData={country}
                    modalDataSetter={setModalCountryData}
                    />
                ))
            )}
            </div>

            <Footer></Footer>
        </>
    )
}