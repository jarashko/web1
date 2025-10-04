#!/bin/bash

# Скрипт для развертывания back.jar на сервере

echo "Загружаем back.jar на сервер..."
scp -P 2222 target/back.jar s388113@helios.cs.ifmo.ru:/home/studs/s388113/httpd-root/fcgi-bin/

echo "Запускаем Java приложение на порту 57655..."
ssh -p 2222 s388113@helios.cs.ifmo.ru "cd /home/studs/s388113/httpd-root/fcgi-bin && nohup java -jar back.jar > server.log 2>&1 &"

echo "Проверяем, что процесс запущен..."
ssh -p 2222 s388113@helios.cs.ifmo.ru "ps aux | grep java | grep back.jar"

echo "Готово! Приложение должно быть доступно по адресу:"
echo "http://helios.cs.ifmo.ru:57654/fcgi-bin/back.jar"


