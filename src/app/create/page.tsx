'use client'

import React from "react";
import {AppCreate} from "@/components/AppCreate";
import {useUserStore} from "@/store/userStore";
import {AppResult} from "@/components/Common/AppResult";

export default function Page() {
  const {userId} = useUserStore();

  return userId ? <AppCreate/> :
    <AppResult status='403' buttonText='Авторизоваться' title='Вы не авторизованы'
               subTitle='Объявления могут создавать только авторизованные пользователи!'/>
};
