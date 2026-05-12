import React, {useState} from 'react';
import {InboxOutlined} from '@ant-design/icons';
import type {UploadProps} from 'antd';
import {Upload} from 'antd';
import {uploadImages} from "@/api/requests/ImagesApi";
import {useFlatStore} from "@/store/flatStore";
import {useMessage} from "@/hooks/useMessage";

const {Dragger} = Upload;

export const CreateMedia = () => {
  const {flat, updateFlat} = useFlatStore();
  const [isUploading, setIsUploading] = useState(false);
  const {contextHolder, success, error} = useMessage();
  console.log(flat.images);
  const uploadRequest: UploadProps['customRequest'] = async ({
                                                               file, onSuccess, onError
                                                             }) => {
    setIsUploading(true);
    try {
      const files = [file] as File[];
      const response = await uploadImages(files);

      updateFlat({
        images: [...flat.images, ...response.images]
      });

      onSuccess?.('Ok', file);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      onError?.(new Error('Ошибка загрузки'));
    } finally {
      setIsUploading(false);
    }
  };

  const props: UploadProps = {
    name: 'flat_images',
    multiple: false,
    accept: 'image/*',
    showUploadList: true,
    listType: 'picture',
    disabled: isUploading,
    customRequest: uploadRequest,
    onChange(info) {
      const {status} = info.file;
      if (status === 'done') {
        success(`${info.file.name} успешно загружен`);
      } else if (status === 'error') {
        error(`${info.file.name} ошибка загрузки`);
      }
    },
    onDrop(e) {
      console.log('Dropped files', e.dataTransfer.files);
    },
  };

  return (
    <>
      <Dragger {...props}>
        {contextHolder}
        <p className="ant-upload-drag-icon">
          <InboxOutlined/>
        </p>
        <p className="ant-upload-text">Нажмите или перетащите файлы в зону для
          загрузки</p>
        <p className="ant-upload-hint">
          Поддерживаются только изображения (JPG, PNG, etc)
        </p>
        {isUploading && <p>Загрузка...</p>}
      </Dragger>
    </>
  );
};
