"use client"

import ButtonPrimary from "@repo/ui/components/ButtonPrimary"
import ButtonPrimaryBlack from "@repo/ui/components/ButtonPrimary/ButtonPrimaryBlack"
import ButtonPrimaryOutlinedBlack from "@repo/ui/components/ButtonPrimaryOutlined/ButtonPrimaryOutlinedBlack"
import ButtonSecondary from "@repo/ui/components/ButtonSecondary"
import Container from "@repo/ui/components/Container"
import LoadingScreen from "@repo/ui/components/LoadingScreen"
import { User } from "@repo/ui/model/User"
import { FormEvent, Suspense, useEffect, useRef, useState } from "react"
import HomeHeader from "./Header"
import HomeFooter from "./Footer"
import { isPassSecure } from "@repo/ui/model/utils/str"
import { addLoginErrMessage, createNewUser, resetLoginErrMessages, attemptLogin } from "@repo/ui/store/reducers/LoginReducer"
import { AppDispatch, useAppSelector } from "@repo/ui/store/store"
import { useDispatch } from "react-redux"
import React from "react"
//import ModalLogin from "./ModalLogin"
//import ModalNewAccount from "./ModalNewAcount"

const ModalNewAccount = React.lazy(() => import("./ModalNewAcount"))
const ModalLogin = React.lazy(() => import("./ModalLogin"));

export default function App({ doLogin, doSignUp, checkEmail }: {
    doLogin: (email: string, password: string) => Promise<User | undefined>,
    doSignUp: (user: Omit<User, "id">) => Promise<User>,
    checkEmail: (email: string) => Promise<boolean>

}) {

    const [modalNewAccountVisible, setModalNewAccountVisible] = useState(false);
    const [modalLoginVisible, setModalLoginVisible] = useState(false);
    //const { setIsLoading, loginCreatedUser, user: loggedUser } = useSelector()

    const loggedUser = useAppSelector((s) => s.loginSlice.loggedUser);
    const errField = useAppSelector((s) => s.loginSlice.errField);
    const errMsg = useAppSelector((s) => s.loginSlice.errMsg);
    const dispatch = useDispatch<AppDispatch>();

    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const newPassRef = useRef<HTMLInputElement>(null);
    const loginRef = useRef<HTMLInputElement>(null);
    const passRef = useRef<HTMLInputElement>(null);




    function submitNewAccount(e: FormEvent<HTMLFormElement>) {
        e.preventDefault(); // no submitting!

        dispatch(resetLoginErrMessages());

        let isValid = true;

        const newUser = {
            name: nameRef.current?.value,
            email: emailRef.current?.value,
            password: newPassRef.current?.value
        } as Omit<User, "id">

        if (!newUser.name?.trim()) {
            dispatch(addLoginErrMessage({ field: 'name', msg: 'O nome é obrigatório' }))
            isValid = false;
        }
        if (!newUser.email?.trim()) {
            dispatch(addLoginErrMessage({ field: 'email', msg: 'O e-mail é obrigatório' }))
            isValid = false;
        } else if (!/.+\@.+\..+/gi.test(newUser.email)) {
            dispatch(addLoginErrMessage({ field: 'email', msg: 'O e-mail deve ter o formato exemplo@dominio.com' }))
            isValid = false;
        }

        if (!newUser.password) {

            dispatch(addLoginErrMessage({ field: 'newPass', msg: 'A senha é obrigatória' }))

            isValid = false;
        } else if (!isPassSecure(newUser.password)) {

            dispatch(addLoginErrMessage({ field: 'newPass', msg: 'A senha deve conter 8 ou mais caracteres, uma letra maiúscula, uma minúscula, um número e um caractere especial' }))

            isValid = false;
        }

        if (!isValid)
            return;



        dispatch(createNewUser({ newUser, checkEmail, doSignUp }));


    }

    function submitLogin(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        dispatch(resetLoginErrMessages());

        let isValid = true;
        const loginInfo = {
            email: loginRef.current?.value,
            pass: passRef.current?.value
        }



        if (!loginInfo.email) {

            dispatch(addLoginErrMessage({ field: 'login', msg: 'O e-mail é obrigatório' }))
            isValid = false;
        }
        if (!loginInfo.pass) {

            dispatch(addLoginErrMessage({ field: 'pass', msg: 'A senha é obrigatória' }))
            isValid = false;
        }

        if (!isValid)
            return;

        dispatch(attemptLogin({ email: loginInfo.email!, pass: loginInfo.pass!, doLogin }));


    }

    function emptyFields() {
        nameRef.current!.value = "";
        emailRef.current!.value = "";
        newPassRef.current!.value = "";
        loginRef.current!.value = "";
        passRef.current!.value = "";



        dispatch(resetLoginErrMessages())
    }


    useEffect(() => {
        if (loggedUser?.id)
            location.replace('/dashboard')
    });


    return <div className="flex-1 flex flex-col">

        <LoadingScreen />

        <HomeHeader clickNewAccount={() => setModalNewAccountVisible(true)} clickLogin={() => setModalLoginVisible(true)} />

        <main className="flex-1 bg-linear-to-b w-[100%] from-blue-bytebank to-white pb-[2em]">
            <Container className="flex flex-col max-[850px]:w-[90%]">
                <section className="flex gap-[1em] max-[850px]:flex-col justify-between items-center my-[2em]">
                    <blockquote className="text-[2em] max-[850px]:text-center max-[850px]:w-[80%] max-[671px]:w-[90%]">
                        <p>Experimente mais liberdade no controle da sua vida financeira.</p>
                        <p>Crie sua conta com a gente</p>
                    </blockquote>
                    <img alt="banner da bytebank" src="/home/graph_banner.svg" className="w-[50%] max-[850px]:w-[100%]" />
                    <section className="min-[672px]:hidden flex justify-between gap-[2ch]">
                        <ButtonPrimaryBlack onClick={() => setModalNewAccountVisible(true)}>Abrir minha conta</ButtonPrimaryBlack>
                        <ButtonPrimaryOutlinedBlack onClick={() => setModalLoginVisible(true)}>Já tenho conta</ButtonPrimaryOutlinedBlack>
                    </section>
                </section>
                <section className="flex flex-col gap-1em items-center my-[2em]">
                    <section className="text-[2em] max-[671px]:text-[1.5em]">
                        <p>Vantagens do nosso banco:</p>
                    </section>
                    <section className="grid grid-cols-4 gap-[2em] mt-[1em] max-[850px]:grid-cols-2 max-[671px]:grid-cols-1">
                        <figure className="text-green-bytebank-dark  flex flex-col gap-[.25em]">
                            <img alt="ícone de presente" src="/home/gift.svg" className="w-[4.5em] mx-auto" />
                            <figcaption className="text-center font-bold">Conta e cartão corporativos</figcaption>
                            <p className="text-center text-grey-bytebank-dark mt-[.5em]">Isso mesmo, nossa conta é digital, sem custo fixo e mais que isso: sem tarifa de manutenção.</p>
                        </figure>
                        <figure className="text-green-bytebank-dark flex flex-col gap-[.25em]">
                            <img alt="ícone de saque" src="/home/withdraw.svg" className="w-[4.5em] mx-auto" />
                            <figcaption className="text-center font-bold">Saque sem custo</figcaption>
                            <p className="text-center text-grey-bytebank-dark mt-[.5em]">Você pade sacar gratuitamente 4x por mês de qualquer banco 24h.</p>
                        </figure>
                        <figure className="text-green-bytebank-dark flex flex-col gap-[.25em]">
                            <img alt="ícone de estrela" src="/home/star.svg" className="w-[4.5em] mx-auto" />
                            <figcaption className="text-center font-bold">Programa de pontos</figcaption>
                            <p className="text-center text-grey-bytebank-dark mt-[.5em]">Você pade acumular pontos com suas compras no crédito sem pagar mensalidade!</p>
                        </figure>
                        <figure className="text-green-bytebank-dark flex flex-col gap-[.25em]">
                            <img alt="ícone de dispositivos" src="/home/devices.svg" className="w-[4.5em] mx-auto" />
                            <figcaption className="text-center font-bold">Seguro dispositivos</figcaption>
                            <p className="text-center text-grey-bytebank-dark mt-[.5em]">Seus dispositivos móveis (computador e laptop) protegidos por uma mensalidade simbólica.</p>
                        </figure>
                    </section>
                </section>

            </Container>
        </main>

        <HomeFooter />

        <Suspense fallback={<aside className={`flex fixed translate-x-[-50%] left-[50%] top-[0] w-[49.5em] max-w-[90%] h-[100vh] z-[99] ${modalNewAccountVisible ? '' : 'hidden'} bg-[#f8f8f8]`}/>}>
            <ModalNewAccount emailRef={emailRef} emptyFields={emptyFields} errField={errField} errMsg={errMsg} modalNewAccountVisible={modalNewAccountVisible} nameRef={nameRef}
                newPassRef={newPassRef} setModalNewAccountVisible={setModalNewAccountVisible} submitNewAccount={submitNewAccount} />        
        </Suspense>

        <Suspense fallback={<aside className={`flex fixed translate-x-[-50%] left-[50%] top-[0] w-[49.5em] max-w-[90%] h-[100vh] z-[99] ${modalNewAccountVisible ? '' : 'hidden'} bg-[#f8f8f8]`}/>}>
            <ModalLogin emptyFields={emptyFields} errField={errField} errMsg={errMsg} loginRef={loginRef} modalLoginVisible={modalLoginVisible} passRef={passRef}
                    setModalLoginVisible={setModalLoginVisible} submitLogin={submitLogin} />
        </Suspense>
        

        <button className={`fixed left-[0] top-[0] w-[100vw] h-[100vh] bg-black/50 z-[98] ${modalNewAccountVisible || modalLoginVisible ? '' : 'hidden'}`}
            onClick={() => { setModalNewAccountVisible(false); setModalLoginVisible(false); emptyFields(); }}>
        </button>

        <LoadingScreen />

    </div>
}

