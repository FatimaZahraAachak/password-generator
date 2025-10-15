import Slider from 'rc-slider'
import 'rc-slider/assets/index.css'
import { useState } from 'react'


import Checkbox from '../Checkbox'

import passwordGif from '../../assets/gif/password.gif'
import copyIcon from '../../assets/icons/copy.svg'
import refreshIcon from '../../assets/icons/refresh.svg'

import './index.css'


const generateSelectedType = (includeLowercase: boolean, includeUppercase: boolean, includeNumbers: boolean, includeSymbols: boolean): string => {
  const typeSelected = [];


  if (includeLowercase) {
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    typeSelected.push(lowercaseChars);

  }
  if (includeUppercase) {
    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    typeSelected.push(uppercaseChars);

  }
  if (includeNumbers) {
    const numberChars = '0123456789';
    typeSelected.push(numberChars);

  }
  if (includeSymbols) {
    const symbolChars = '!@#$%^&*()_+~`|}{[]:;?><,./-=';
    typeSelected.push(symbolChars);

  }
  if (!includeLowercase && !includeUppercase && !includeNumbers && !includeSymbols) {
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    typeSelected.push(lowercaseChars);

  }
  return typeSelected.join('');
}


const generatePassword = (length: number, includeLowercase: boolean, includeUppercase: boolean, includeNumbers: boolean, includeSymbols: boolean): string => {

  const typeSelected = generateSelectedType(includeLowercase, includeUppercase, includeNumbers, includeSymbols);
  let passwordArray: string[] = [];
  for (let i = 0; i < length; i++) {
    passwordArray.push(typeSelected[Math.floor(Math.random() * typeSelected.length)])
  }
  return passwordArray.join('');
}


const generateStrength = (password: string): "weak" | "medium" | "strong" => {
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

  let hasLowercase = false;
  let hasUppercase = false;
  let hasNumbers = false;
  let hasSymbols = false;
  for (let char of password) {
    if (lowercase.includes(char)) hasLowercase = true;
    else if (uppercase.includes(char)) hasUppercase = true;
    else if (numbers.includes(char)) hasNumbers = true;
    else if (symbols.includes(char)) hasSymbols = true;
  }
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (hasLowercase) score++;
  if (hasUppercase) score++;
  if (hasNumbers) score++;
  if (hasSymbols) score++;
  if (score <= 2) return "weak";
  else if (score <= 4) return "medium"
  else return "strong";

}


const PasswordGenerator = () => {
  const [password, setPassword] = useState<string>("");
  const [passwordLength, setPasswordLength] = useState<number>(10);
  const [includeUppercase, setIncludeUppercase] = useState<boolean>(false);
  const [includeLowercase, setIncludeLowercase] = useState<boolean>(true);
  const [includeNumbers, setIncludeNumbers] = useState<boolean>(false);
  const [includeSymbols, setIncludeSymbols] = useState<boolean>(false);
  const [copyStatus, setCopyStatus] = useState<string>('Copy');
  const [strength, setStrength] = useState<string>("");
  const onChangePasswordLength = (value: any) => {
    setPasswordLength(value)
  }
  const handlePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  }
  const handleUppercaseChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIncludeUppercase(e.target.checked)
  }

  const handleLowercaseChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIncludeLowercase(e.target.checked)
  }
  const handleNumbersChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIncludeNumbers(e.target.checked)
  }
  const handleSymbolsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIncludeSymbols(e.target.checked)
  }
  const handleClickButton = () => {
    if (!password) {
      return;
    }
    navigator.clipboard.writeText(password)
      .then(() => {
        setCopyStatus('Copied!');
        setTimeout(() => setCopyStatus('Copy'), 2000);
      })
      .catch(() => {
        setCopyStatus('Failed');
      });
  }




  const handleRefresh = () => {
    const newPassword = generatePassword(passwordLength, includeLowercase, includeUppercase, includeNumbers, includeSymbols);

    setPassword(newPassword);
    const newStrength = generateStrength(newPassword);
    setStrength(newStrength);
  }

  return (
    <div className="password-wrapper">
      <div className="gif">
        <img src={passwordGif} alt="Password Gif" />
      </div>
      <div className="tac">
        <h2 className="title">PASSWORD GENERATOR</h2>
        <p className="subtitle">
          Ensure online account safety by creating strong and secure passwords
        </p>
      </div>
      <div className="password-input-wrapper">
        <div className="password-field">
          <input type="text" placeholder="your password" value={password} onChange={handlePassword} readOnly />
          <img src={refreshIcon} alt="refresh the password" onClick={handleRefresh} />
        </div>
        <button className={`copy-btn ${copyStatus === 'Copied! ✅' ? 'copied' : ''}`} onClick={handleClickButton} >
          <img src={copyIcon} alt="copy password" />
          {copyStatus}
        </button>
      </div>





      <span className={`strength-text ${strength}`}>{strength}</span>
      <div className="slider">
        <div>
          <label id="slider-label">Password Length: </label>
          <span>{passwordLength}</span>
        </div>
        <Slider
          max={30}
          min={5}
          value={passwordLength}
          onChange={onChangePasswordLength}
          className="slider-style"
        />
      </div>
      <div className="elements">
        <Checkbox id="uppercase" label="Uppercase" checked={includeUppercase} name="upper" onChange={handleUppercaseChange} />
        <Checkbox id="lowercase" label="Lowercase" checked={includeLowercase} name="lower" onChange={handleLowercaseChange} />
        <Checkbox id="numbers" label="Numbers" checked={includeNumbers} name="numbers" onChange={handleNumbersChange} />
        <Checkbox id="special chars" label="Special Characters" checked={includeSymbols} name="specialChars" onChange={handleSymbolsChange} />
      </div>
    </div>
  )
}

export default PasswordGenerator
