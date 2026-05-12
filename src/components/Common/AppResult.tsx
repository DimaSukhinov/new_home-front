import React from 'react';
import {Button, Result} from 'antd';

type AppResultPropsType = {
  title?: string;
  subTitle?: string;
  buttonText?: string;
  status: '403' | '404' | '500' | 'success' | 'info' | 'warning' | 'error';
  href?: string;
}

export const AppResult = ({
                            status, buttonText, subTitle, title, href
                          }: AppResultPropsType) => (
  <Result
    status={status}
    title={title}
    subTitle={subTitle}
    extra={buttonText && <Button href={href} type="primary">{buttonText}</Button>}
  />
);
