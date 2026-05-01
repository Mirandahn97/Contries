import { useEffect } from "react";
import style from './CountryModal.module.scss'

export function CountryModal({ CountryData, setCountryData }) {

    console.log(CountryData);


    useEffect(() => {
        const modalDiv = document.getElementById('modalOuterDiv')
        if (CountryData) {
            modalDiv.classList.remove(style.modalHide)
        }
    }, [CountryData])

    function hideModal() {
        const modalDiv = document.getElementById('modalOuterDiv')
        modalDiv.classList.add(style.modalHide)
        setCountryData(null)
    }

    return (
        <div onClick={hideModal} id="modalOuterDiv" className={`${style.modalOuterDiv} ${style.modalHide}`}>
            <div onClick={(e) => e.stopPropagation()} className={style.modalInnerDiv}>
                {CountryData && (
                    <>
                        <p>{CountryData.name}</p>
                        <p>{CountryData.currency}</p>
                        {CountryData.languages.map((language) => {
                            return (
                              <>
                                    <p>{language.name}</p>
                                    <p>{language.native}</p>
                                    </>
                            )

                        })}
                    </>
                )}
            </div>
        </div>
    )
}