import React from "react";
import styles from './styles.module.css';

export const AppFooter = () => {

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.blockWrapper}>
          <h4>О компании</h4>
          <span>О нас</span>
          <span>Обратная связь</span>
          <span>Правила и условия</span>
        </div>
        <div className={styles.blockWrapper}>
          <h4>Пользователю</h4>
          <span>Профиль</span>
          <span>Избранное</span>
          <span>Вопросы и ответы</span>
        </div>
        <div className={styles.blockWrapper}>
          <h4>Партнёрам</h4>
          <span>Войти</span>
          <span>Обратная связь</span>
          <span>Правила и условия</span>
        </div>
        <div className={styles.blockWrapper}>
          <h4>Контакты</h4>
          <a href="tel: +375336294585">+375336294585</a>
          <a href="mailto: newhome@gmail.com">newhome@gmail.com</a>
          <span>Режим работы</span>
          <span>онлайн заказы:</span>
          <span>круглосуточно</span>
          <span>менеджер: 9:00 - 17:00</span>
        </div>
      </div>
    </div>
  )
};
