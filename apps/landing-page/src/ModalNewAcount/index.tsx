"use client"

import ButtonSecondary from "@repo/ui/components/ButtonSecondary";
import { PossibleErrMessages } from "@repo/ui/store/reducers/LoginReducer";
import { FormEvent, RefObject } from "react";




export default function ModalNewAccount({modalNewAccountVisible, setModalNewAccountVisible, errField, emptyFields, errMsg, nameRef, emailRef, newPassRef, submitNewAccount} : {
    modalNewAccountVisible: boolean,
    setModalNewAccountVisible: React.Dispatch<React.SetStateAction<boolean>>,
    errField: string,
    emptyFields: () => void,
    errMsg: PossibleErrMessages,
    nameRef: RefObject<HTMLInputElement | null>,
    emailRef: RefObject<HTMLInputElement | null>,
    newPassRef: RefObject<HTMLInputElement | null>,
    submitNewAccount: (e: FormEvent<HTMLFormElement>) => void
}) {
    return <aside className={`flex fixed translate-x-[-50%] left-[50%] top-[0] w-[49.5em] max-w-[90%] h-[100vh] z-[99] ${modalNewAccountVisible ? '' : 'hidden'} bg-[#f8f8f8]`}>
        <button className="absolute cursor-pointer top-[1em] right-[1em]" onClick={() => { setModalNewAccountVisible(false); emptyFields() }}>
            <img src="/home/x.svg" alt="fechar" className="h-[1em]" />
        </button>

        <form onSubmit={(e) => submitNewAccount(e)} className="flex flex-col p-[2em] py-[1em] w-[100%] max-[490px]:p-[1em]">
            <img src="/home/girl_on_pc.svg" alt="Cadastro de usuário" className="h-[20em] mx-auto" />
            <fieldset className="flex flex-col mx-[10%]">
                <legend className="font-bold mb-[1em]">Preencha os campos abaixo para criar sua conta corrente!</legend>
                <section className="flex flex-col gap-[.25em] mb-[1em]">
                    <label htmlFor="name" className="font-bold">Nome</label>
                    <input ref={nameRef} id="name" type="text" placeholder="Digite seu nome completo"
                        className={`p-[.5em] w-[100%] border-[.1em]  rounded-[.25em] bg-white ${errField.includes('name') ? 'border-red-bytebank-dark' : 'border-grey-bytebank'}`} />
                    {errField.includes('name') && <span className="text-red-bytebank-dark font-bold">{errMsg.name}</span>}
                </section>
                <section className="flex flex-col gap-[.25em] mb-[1em]">
                    <label htmlFor="email" className="font-bold">Email</label>
                    <input ref={emailRef} id="email" type="text" placeholder="Digite seu e-mail"
                        className={`p-[.5em] w-[100%] border-[.1em]  rounded-[.25em] bg-white ${errField.includes('email') ? 'border-red-bytebank-dark' : 'border-grey-bytebank'}`} />
                    {errField.includes('email') && <span className="text-red-bytebank-dark font-bold">{errMsg.email}</span>}
                </section>
                <section className="flex flex-col gap-[.25em] mb-[1em]">
                    <label htmlFor="newPass" className="font-bold">Senha</label>
                    <input ref={newPassRef} id="newPass" type="password" placeholder="Digite sua senha"
                        className={`p-[.5em] w-[100%] border-[.1em]  rounded-[.25em] bg-white ${errField.includes('newPass') ? 'border-red-bytebank-dark' : 'border-grey-bytebank'}`} />
                    {errField.includes('newPass') && <span className="text-red-bytebank-dark font-bold">{errMsg.newPass}</span>}
                </section>
                <ButtonSecondary type="submit" className="mt-[1em] w-[50%] self-center">
                    Criar Conta
                </ButtonSecondary>
            </fieldset>
        </form>
    </aside>
}