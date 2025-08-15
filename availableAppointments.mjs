import axios from 'axios';
import { exec } from "child_process";
import { buzzAlarmLoop } from "./buzzAlarm.mjs";
import { checkExact, checkPoint, checkRange, signAuth } from "./preConfigs.mjs";

/**
 * ICBC Slot
 * @typedef {Object} Slot
 * @property {{date: String}} appointmentDt - Object containing the slot date
 * @property {String} startTm - Show the time where the slot is available
 */

/**
 * @param {Slot[]} slots Array of slot Information about the user.
 * @return {Slot|undefined} slot
 */
export const getSpot = ({ slots}) => {
  return (
      checkExact && slots.find(
        (slot) => {
          return (checkRange.after < slot.appointmentDt.date) && (slot.appointmentDt.date <= checkRange.to)
        })
    ) ||
    (!checkExact && slots.length && slots[0]);
}

export const availableAppointments = (auth) => {
  console.log('Checking slots...')
  return axios
    .create(signAuth(auth))
    .post('/web/getAvailableAppointments', checkPoint())
}

const execError = (error, stdout, stderr) => {
  error && console.log(`error: ${error.message}`) ||
  stderr && console.log(`stderr: ${stderr}`)
}

export const checkSlots = ({ data: slots }) => {
  const slot = getSpot({ slots })
  if (!slot) return true;

  exec('osascript -e beep', execError);
  const msg = `Slot found at ${slot.appointmentDt.date} ${slot.startTm}`;
  const messageCall = `osascript -e 'display notification "${msg}"'`;
  exec(messageCall, execError);
  buzzAlarmLoop(msg)
  return false;
}
