import React from 'react'
import VisionMission from '../pages_components/visionandmission/visioneandmissionsec1'
import Visionandmissionsec2 from '../pages_components/visionandmission/visionandmissionsec2'
import MissionSection from '../pages_components/visionandmission/visionandmissionsec3'
import ValuesSection from '../pages_components/visionandmission/visionandmissionsec4'
import ImpactGoals from '../pages_components/visionandmission/visionandmissionsec5'
import FlexibleWorkspace from '../pages_components/visionandmission/visionandmissionsec6'
import CozoneSearchSec7 from '../pages_components/visionandmission/visionandmissionsec7'
function Visionandmission() {
    return (
        <>
            <VisionMission heading={"Our Vision & Mission"} text={"Building Pakistan's flexible work future through sustainable workspace sharing"} />
            <Visionandmissionsec2 />
            <MissionSection />
            <ValuesSection />
            <ImpactGoals />
            <FlexibleWorkspace />
            <CozoneSearchSec7 />
        </>
    )
}

export default Visionandmission
