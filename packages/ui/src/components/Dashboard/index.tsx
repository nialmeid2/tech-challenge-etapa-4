"use client"

import Container from "@repo/ui/components/Container/index";
import HeaderDashboard from "@repo/ui/components/Header/index";
import LoadingScreen from "@repo/ui/components/LoadingScreen/index";
import MenuDashboard from "@repo/ui/components/MenuDashboard/index";
//import Statement from "@repo/ui/components/Statement/index";
import Summary from "@repo/ui/components/Summary/index";
import { ReactNode, Suspense } from "react";
import { LoadedPageInfo } from "../../serverActions";
import React from "react";

const Statement = React.lazy(() => import('@repo/ui/components/Statement/index'));


export default function Dashboard({ clearLoggedUser, loadPageInfo, children }: {
    clearLoggedUser: () => Promise<void>,
    loadPageInfo: () => LoadedPageInfo,
    children: ReactNode
}) {


    return <div className="flex-1 flex flex-col">
        <HeaderDashboard clearLoggedUser={clearLoggedUser} />

        <main className="flex-1 bg-green-bytebank-light">
            <Container className="flex max-[1100px]:flex-col">
                <MenuDashboard clearLoggedUser={clearLoggedUser} />
                <Summary>
                    {children}
                </Summary>
                <Suspense fallback={<div className="min-[1100px]:w-[25%] bg-grey-bytebank-light mb-[2em] min-[1100px]:my-[2em] min-[1100px]:ml-[2ch] p-[1em] rounded-[.5em] text-black"/>}>
                    <Statement loadPageInfo={loadPageInfo}/>                
                </Suspense>
            </Container>
        </main>

        <LoadingScreen />

    </div>
}