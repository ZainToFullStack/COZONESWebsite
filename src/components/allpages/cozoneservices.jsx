import React from 'react'
import CozoneServicesSec1 from '../pages_components/services/sevicessec1'
import CozoneServicesSec2 from '../pages_components/services/servicessec2'
import ItServicesSec2 from '../pages_components/services/itServicessec2'
import { useParams } from 'react-router-dom'
function Cozoneservices() {
    const { serv } = useParams();



    return (
        <>
            <CozoneServicesSec1 />

            {serv === 'cozone' && <CozoneServicesSec2 />}
            {serv === 'itservices' && <ItServicesSec2 />}


        </>
    )
}

export default Cozoneservices
