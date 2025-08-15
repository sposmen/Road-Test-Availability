import playSound from "play-sound";
import { exec } from 'node:child_process'

const player = playSound({})

export const buzzAlarmLoop = (msg) => {
  console.log(msg)
  const nextTickCall = () => process.nextTick(() => buzzAlarmLoop(msg));
  const soundFile = 'mixkit-warning-alarm-buzzer-991.wav'

  if(process.platform === 'win32'){
    const windowsCommand = `powershell -c (New-Object Media.SoundPlayer '${soundFile}').PlaySync()`
    exec(windowsCommand, nextTickCall);
  } else {
    player.play(soundFile, nextTickCall)
  }
}
