import dotenv from 'dotenv';

import { availableAppointments, checkSlots } from './availableAppointments.mjs'
import { login } from "./login.mjs";
import { nextCheck } from "./preConfigs.mjs";

dotenv.config();

const errorRecheck = e => {
  console.log(e);
  retryCheck()
}

const checkAppointments = () => {
  console.log(new Date().toString(), ' Checking...');
  login().then(checkAvailability).catch(errorRecheck)
}

const retryCheck = () => {
  setTimeout(checkAppointments, nextCheck())
}

const checkAvailability = ({ headers }) => {
  availableAppointments(headers['authorization'])
    .then(checkSlots)
    .then((retry) => retry && retryCheck())
    .catch(errorRecheck)
}

checkAppointments();
