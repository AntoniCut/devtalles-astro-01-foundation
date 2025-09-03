/*
    -------------------------------------------------------------------------
    ----------  dev-talles.antonydev.tech/  ---------------------------------
    ----------  /astro-framework-sitios-web-orientados-contenido/  ----------
    ----------  /01-foundation/  --------------------------------------------
    ----------  /src/script/  -----------------------------------------------
    ----------  /update-current-date.ts  ------------------------------------
    -------------------------------------------------------------------------
*/


export const updateCurrentDate = () => {

    
    const dateReal = document.querySelector('#dateReal') as HTMLSpanElement;
    const year = document.querySelector('#year') as HTMLSpanElement;

    const updateDate = () => {

        const now = new Date();
        if (year) 
            year.textContent = `Año real: ${now.getFullYear()}`;
        
        if (dateReal) 
            dateReal.textContent = `Momento actual real: ${now.toLocaleTimeString()}`;
    }
                  
    setInterval(updateDate, 1000);

}
