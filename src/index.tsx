import React from 'react'
import {Composition,registerRoot} from 'remotion'
import {Scene} from './Scene'
registerRoot(()=> <Composition id="Fisheye" component={Scene} width={1080} height={1102} fps={30} durationInFrames={60}/>)
