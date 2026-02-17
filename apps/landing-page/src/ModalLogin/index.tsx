"use state"

import ButtonPrimary from "@repo/ui/components/ButtonPrimary";
import { PossibleErrMessages } from "@repo/ui/store/reducers/LoginReducer";
import { FormEvent } from "react";

export default function ModalLogin({modalLoginVisible, emptyFields, setModalLoginVisible, submitLogin, loginRef, passRef, errField, errMsg} : {
    modalLoginVisible: boolean,
    emptyFields: () => void,
    setModalLoginVisible: React.Dispatch<React.SetStateAction<boolean>>,
    submitLogin: (e: FormEvent<HTMLFormElement>) => void,
    loginRef: React.RefObject<HTMLInputElement | null>,
    passRef: React.RefObject<HTMLInputElement | null>,    
    errField: string,
    errMsg: PossibleErrMessages


}) {
    return <aside className={`flex fixed translate-x-[-50%] left-[50%] top-[0] w-[49.5em] max-w-[90%] h-[100vh] z-[99] ${modalLoginVisible ? '' : 'hidden'} bg-[#f8f8f8]`}>
        <button className="absolute cursor-pointer top-[1em] right-[1em]" onClick={() => { setModalLoginVisible(false); emptyFields() }}>
            <img src="/home/x.svg" alt="fechar" className="h-[1em]" />
        </button>

        <form onSubmit={(e) => submitLogin(e)} className="flex flex-col p-[2em] py-[1em] w-[100%] max-[490px]:p-[1em]">
            <img src="/home/boy_on_a_phone.svg" alt="Entrar na sua conta" className="h-[20em] mx-auto" />
            <fieldset className="flex flex-col mx-[10%]">
                <legend className="font-bold mb-[1em]">Login</legend>
                <section className="flex flex-col gap-[.25em] mb-[1em]">
                    <label htmlFor="login" className="font-bold">Email</label>
                    <input ref={loginRef} id="login" type="text" placeholder="Digite seu e-mail"
                        className={`p-[.5em] w-[100%] border-[.1em]  rounded-[.25em] bg-white ${errField.includes('login') ? 'border-red-bytebank-dark' : 'border-grey-bytebank'}`} />
                    {errField.includes('login') && <span className="text-red-bytebank-dark font-bold">{errMsg.login}</span>}
                </section>
                <section className="flex flex-col gap-[.25em] mb-[1em]">
                    <label htmlFor="pass" className="font-bold">Senha</label>
                    <input ref={passRef} id="pass" type="password" placeholder="Digite sua senha"
                        className={`p-[.5em] w-[100%] border-[.1em]  rounded-[.25em] bg-white ${errField.includes('pass') ? 'border-red-bytebank-dark' : 'border-grey-bytebank'}`} />
                    {errField.includes('pass') && <span className="text-red-bytebank-dark font-bold">{errMsg.pass}</span>}
                </section>
                <ButtonPrimary type="submit" className="mt-[1em] w-[50%] self-center">
                    Acessar
                </ButtonPrimary>
            </fieldset>
        </form>
    </aside>
}