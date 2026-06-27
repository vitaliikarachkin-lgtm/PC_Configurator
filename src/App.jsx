import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import ConfigBlock from "./components/ConfigBlock";
import BlockAllC from "./components/BlockAllComponents";
import BlockInfoC from "./components/BlockInfoComponents";
import BlockHelp from "./components/BlockHelp";
import BlockListC from "./components/BlockListComponents";
import AuthModal from "./components/AuthModal";



const gameComponents = {
  CPU: [
    // ========== INTEL ==========
    {
      model: "Intel Core i5-14600K",
      company: "Intel",
      modelName: "Core i5-14600K",
      chipset: "LGA1700 (Z790, B760, H770)",
      socket: "LGA1700",
      tdp: 125,
      specs: [
        "14 ядер (6P+8E) / 20 потоков",
        "3.5 ГГц (база P-cores)",
        "5.3 ГГц (макс)",
        "Чипсет: LGA1700 (Z790, B760, H770)",
        "Сокет: LGA1700",
        "TDP: 125 Вт"
      ],
      avgPrice: 32000,
    },
    {
      model: "Intel Core i5-14600KF",
      company: "Intel",
      modelName: "Core i5-14600KF",
      chipset: "LGA1700 (Z790, B760, H770)",
      socket: "LGA1700",
      tdp: 125,
      specs: [
        "14 ядер (6P+8E) / 20 потоков",
        "3.5 ГГц (база P-cores)",
        "5.3 ГГц (макс)",
        "без встроенной графики",
        "Чипсет: LGA1700 (Z790, B760, H770)",
        "Сокет: LGA1700",
        "TDP: 125 Вт"
      ],
      avgPrice: 30500,
    },
    {
      model: "Intel Core i7-14700K",
      company: "Intel",
      modelName: "Core i7-14700K",
      chipset: "LGA1700 (Z790, B760, H770)",
      socket: "LGA1700",
      tdp: 125,
      specs: [
        "20 ядер (8P+12E) / 28 потоков",
        "3.4 ГГц (база P-cores)",
        "5.6 ГГц (макс)",
        "Чипсет: LGA1700 (Z790, B760, H770)",
        "Сокет: LGA1700",
        "TDP: 125 Вт"
      ],
      avgPrice: 42000,
    },
    {
      model: "Intel Core i7-14700KF",
      company: "Intel",
      modelName: "Core i7-14700KF",
      chipset: "LGA1700 (Z790, B760, H770)",
      socket: "LGA1700",
      tdp: 125,
      specs: [
        "20 ядер (8P+12E) / 28 потоков",
        "3.4 ГГц (база P-cores)",
        "5.6 ГГц (макс)",
        "без встроенной графики",
        "Чипсет: LGA1700 (Z790, B760, H770)",
        "Сокет: LGA1700",
        "TDP: 125 Вт"
      ],
      avgPrice: 40000,
    },
    {
      model: "Intel Core i9-14900K",
      company: "Intel",
      modelName: "Core i9-14900K",
      chipset: "LGA1700 (Z790, B760, H770)",
      socket: "LGA1700",
      tdp: 150,
      specs: [
        "24 ядра (8P+16E) / 32 потока",
        "3.2 ГГц (база P-cores)",
        "6.0 ГГц (макс)",
        "Чипсет: LGA1700 (Z790, B760, H770)",
        "Сокет: LGA1700",
        "TDP: 150 Вт"
      ],
      avgPrice: 58000,
    },
    {
      model: "Intel Core i9-14900KF",
      company: "Intel",
      modelName: "Core i9-14900KF",
      chipset: "LGA1700 (Z790, B760, H770)",
      socket: "LGA1700",
      tdp: 150,
      specs: [
        "24 ядра (8P+16E) / 32 потока",
        "3.2 ГГц (база P-cores)",
        "6.0 ГГц (макс)",
        "без встроенной графики",
        "Чипсет: LGA1700 (Z790, B760, H770)",
        "Сокет: LGA1700",
        "TDP: 150 Вт"
      ],
      avgPrice: 56000,
    },
    {
      model: "Intel Core Ultra 5 245K",
      company: "Intel",
      modelName: "Core Ultra 5 245K",
      chipset: "LGA1851 (Z890, B860)",
      socket: "LGA1851",
      tdp: 125,
      specs: [
        "14 ядер (6P+8E) / 14 потоков (без HT)",
        "4.2 ГГц (база P-cores)",
        "5.2 ГГц (макс)",
        "NPU для AI",
        "Чипсет: LGA1851 (Z890, B860)",
        "Сокет: LGA1851",
        "TDP: 125 Вт"
      ],
      avgPrice: 35000,
    },
    {
      model: "Intel Core Ultra 7 265K",
      company: "Intel",
      modelName: "Core Ultra 7 265K",
      chipset: "LGA1851 (Z890, B860)",
      socket: "LGA1851",
      tdp: 125,
      specs: [
        "20 ядер (8P+12E) / 20 потоков (без HT)",
        "4.0 ГГц (база P-cores)",
        "5.5 ГГц (макс)",
        "NPU",
        "Чипсет: LGA1851 (Z890, B860)",
        "Сокет: LGA1851",
        "TDP: 125 Вт"
      ],
      avgPrice: 48000,
    },
    {
      model: "Intel Core Ultra 9 285K",
      company: "Intel",
      modelName: "Core Ultra 9 285K",
      chipset: "LGA1851 (Z890, B860)",
      socket: "LGA1851",
      tdp: 150,
      specs: [
        "24 ядра (8P+16E) / 24 потока (без HT)",
        "3.7 ГГц (база P-cores)",
        "5.7 ГГц (макс)",
        "NPU",
        "Чипсет: LGA1851 (Z890, B860)",
        "Сокет: LGA1851",
        "TDP: 150 Вт"
      ],
      avgPrice: 65000,
    },
    // ========== AMD RYZEN ==========
    {
      model: "AMD Ryzen 5 7600X",
      company: "AMD",
      modelName: "Ryzen 5 7600X",
      chipset: "AM5 (B650, X670, B850, X870)",
      socket: "AM5",
      tdp: 105,
      specs: [
        "6 ядер / 12 потоков",
        "4.7 ГГц (база)",
        "5.3 ГГц (макс)",
        "Чипсет: AM5 (B650, X670, B850, X870)",
        "Сокет: AM5",
        "TDP: 105 Вт"
      ],
      avgPrice: 23000,
    },
    {
      model: "AMD Ryzen 5 9600X",
      company: "AMD",
      modelName: "Ryzen 5 9600X",
      chipset: "AM5 (B650, X670, B850, X870)",
      socket: "AM5",
      tdp: 105,
      specs: [
        "6 ядер / 12 потоков",
        "4.8 ГГц (база)",
        "5.4 ГГц (макс)",
        "Чипсет: AM5 (B650, X670, B850, X870)",
        "Сокет: AM5",
        "TDP: 105 Вт"
      ],
      avgPrice: 26000,
    },
    {
      model: "AMD Ryzen 7 7700X",
      company: "AMD",
      modelName: "Ryzen 7 7700X",
      chipset: "AM5 (B650, X670, B850, X870)",
      socket: "AM5",
      tdp: 105,
      specs: [
        "8 ядер / 16 потоков",
        "4.5 ГГц (база)",
        "5.4 ГГц (макс)",
        "Чипсет: AM5 (B650, X670, B850, X870)",
        "Сокет: AM5",
        "TDP: 105 Вт"
      ],
      avgPrice: 32000,
    },
    {
      model: "AMD Ryzen 7 7800X3D",
      company: "AMD",
      modelName: "Ryzen 7 7800X3D",
      chipset: "AM5 (B650, X670, B850, X870)",
      socket: "AM5",
      tdp: 120,
      specs: [
        "8 ядер / 16 потоков",
        "4.2 ГГц (база)",
        "5.0 ГГц (макс)",
        "3D V-Cache (96 МБ L3)",
        "Чипсет: AM5 (B650, X670, B850, X870)",
        "Сокет: AM5",
        "TDP: 120 Вт"
      ],
      avgPrice: 45000,
    },
    {
      model: "AMD Ryzen 9 7900X",
      company: "AMD",
      modelName: "Ryzen 9 7900X",
      chipset: "AM5 (B650, X670, B850, X870)",
      socket: "AM5",
      tdp: 170,
      specs: [
        "12 ядер / 24 потока",
        "4.7 ГГц (база)",
        "5.6 ГГц (макс)",
        "Чипсет: AM5 (B650, X670, B850, X870)",
        "Сокет: AM5",
        "TDP: 170 Вт"
      ],
      avgPrice: 43000,
    },
    {
      model: "AMD Ryzen 9 7950X",
      company: "AMD",
      modelName: "Ryzen 9 7950X",
      chipset: "AM5 (B650, X670, B850, X870)",
      socket: "AM5",
      tdp: 170,
      specs: [
        "16 ядер / 32 потока",
        "4.5 ГГц (база)",
        "5.7 ГГц (макс)",
        "Чипсет: AM5 (B650, X670, B850, X870)",
        "Сокет: AM5",
        "TDP: 170 Вт"
      ],
      avgPrice: 57000,
    },
    {
      model: "AMD Ryzen 9 7950X3D",
      company: "AMD",
      modelName: "Ryzen 9 7950X3D",
      chipset: "AM5 (B650, X670, B850, X870)",
      socket: "AM5",
      tdp: 120,
      specs: [
        "16 ядер / 32 потока",
        "4.2 ГГц (база)",
        "5.7 ГГц (макс)",
        "3D V-Cache (128 МБ L3)",
        "Чипсет: AM5 (B650, X670, B850, X870)",
        "Сокет: AM5",
        "TDP: 120 Вт"
      ],
      avgPrice: 75000,
    },
    {
      model: "AMD Ryzen 9 9950X",
      company: "AMD",
      modelName: "Ryzen 9 9950X",
      chipset: "AM5 (B650, X670, B850, X870)",
      socket: "AM5",
      tdp: 170,
      specs: [
        "16 ядер / 32 потока",
        "4.3 ГГц (база)",
        "5.7 ГГц (макс)",
        "Чипсет: AM5 (B650, X670, B850, X870)",
        "Сокет: AM5",
        "TDP: 170 Вт"
      ],
      avgPrice: 62000,
    },
    {
      model: "AMD Ryzen 9 9950X3D",
      company: "AMD",
      modelName: "Ryzen 9 9950X3D",
      chipset: "AM5 (B650, X670, B850, X870)",
      socket: "AM5",
      tdp: 120,
      specs: [
        "16 ядер / 32 потока",
        "4.0 ГГц (база)",
        "5.6 ГГц (макс)",
        "3D V-Cache (192 МБ L3)",
        "Чипсет: AM5 (B650, X670, B850, X870)",
        "Сокет: AM5",
        "TDP: 120 Вт"
      ],
      avgPrice: 85000,
    },
  ],
  GPU: [
    // ========== NVIDIA ==========
    {
      model: "NVIDIA GeForce RTX 2060 Super",
      company: "NVIDIA",
      modelName: "RTX 2060 Super",
      vram: "8 GB",
      powerConsumption: 175,
      specs: [
        "2176 CUDA-ядер",
        "Видеопамять: 8 GB GDDR6",
        "Ширина шины: 256-бит",
        "Пропускная способность: 448 ГБ/с (PCIe 3.0)",
        "Потребление: 175 Вт"
      ],
      avgPrice: 19000,
    },
    {
      model: "NVIDIA GeForce RTX 2080 Super",
      company: "NVIDIA",
      modelName: "RTX 2080 Super",
      vram: "8 GB",
      powerConsumption: 250,
      specs: [
        "3072 CUDA-ядер",
        "Видеопамять: 8 GB GDDR6",
        "Ширина шины: 256-бит",
        "Пропускная способность: 496 ГБ/с (PCIe 3.0)",
        "Потребление: 250 Вт"
      ],
      avgPrice: 38000,
    },
    {
      model: "NVIDIA GeForce RTX 3060",
      company: "NVIDIA",
      modelName: "RTX 3060",
      vram: "12 GB",
      powerConsumption: 170,
      specs: [
        "3584 CUDA-ядер",
        "Видеопамять: 12 GB GDDR6",
        "Ширина шины: 192-бит",
        "Пропускная способность: 360 ГБ/с (PCIe 4.0)",
        "Потребление: 170 Вт"
      ],
      avgPrice: 25000,
    },
    {
      model: "NVIDIA GeForce RTX 3060 Ti",
      company: "NVIDIA",
      modelName: "RTX 3060 Ti",
      vram: "8 GB",
      powerConsumption: 200,
      specs: [
        "4864 CUDA-ядер",
        "Видеопамять: 8 GB GDDR6",
        "Ширина шины: 256-бит",
        "Пропускная способность: 448 ГБ/с (PCIe 4.0)",
        "Потребление: 200 Вт"
      ],
      avgPrice: 30000,
    },
    {
      model: "NVIDIA GeForce RTX 3070",
      company: "NVIDIA",
      modelName: "RTX 3070",
      vram: "8 GB",
      powerConsumption: 220,
      specs: [
        "5888 CUDA-ядер",
        "Видеопамять: 8 GB GDDR6",
        "Ширина шины: 256-бит",
        "Пропускная способность: 448 ГБ/с (PCIe 4.0)",
        "Потребление: 220 Вт"
      ],
      avgPrice: 40000,
    },
    {
      model: "NVIDIA GeForce RTX 3070 Ti",
      company: "NVIDIA",
      modelName: "RTX 3070 Ti",
      vram: "8 GB",
      powerConsumption: 290,
      specs: [
        "6144 CUDA-ядер",
        "Видеопамять: 8 GB GDDR6X",
        "Ширина шины: 256-бит",
        "Пропускная способность: 608 ГБ/с (PCIe 4.0)",
        "Потребление: 290 Вт"
      ],
      avgPrice: 48000,
    },
    {
      model: "NVIDIA GeForce RTX 3080",
      company: "NVIDIA",
      modelName: "RTX 3080",
      vram: "10 GB",
      powerConsumption: 320,
      specs: [
        "8704 CUDA-ядер",
        "Видеопамять: 10 GB GDDR6X",
        "Ширина шины: 320-бит",
        "Пропускная способность: 760 ГБ/с (PCIe 4.0)",
        "Потребление: 320 Вт"
      ],
      avgPrice: 65000,
    },
    {
      model: "NVIDIA GeForce RTX 3080 Ti",
      company: "NVIDIA",
      modelName: "RTX 3080 Ti",
      vram: "12 GB",
      powerConsumption: 350,
      specs: [
        "10240 CUDA-ядер",
        "Видеопамять: 12 GB GDDR6X",
        "Ширина шины: 384-бит",
        "Пропускная способность: 912 ГБ/с (PCIe 4.0)",
        "Потребление: 350 Вт"
      ],
      avgPrice: 85000,
    },
    {
      model: "NVIDIA GeForce RTX 3090",
      company: "NVIDIA",
      modelName: "RTX 3090",
      vram: "24 GB",
      powerConsumption: 350,
      specs: [
        "10496 CUDA-ядер",
        "Видеопамять: 24 GB GDDR6X",
        "Ширина шины: 384-бит",
        "Пропускная способность: 936 ГБ/с (PCIe 4.0)",
        "Потребление: 350 Вт"
      ],
      avgPrice: 110000,
    },
    {
      model: "NVIDIA GeForce RTX 3090 Ti",
      company: "NVIDIA",
      modelName: "RTX 3090 Ti",
      vram: "24 GB",
      powerConsumption: 450,
      specs: [
        "10752 CUDA-ядер",
        "Видеопамять: 24 GB GDDR6X",
        "Ширина шины: 384-бит",
        "Пропускная способность: 1008 ГБ/с (PCIe 4.0)",
        "Потребление: 450 Вт"
      ],
      avgPrice: 130000,
    },
    {
      model: "NVIDIA GeForce RTX 4060 Ti",
      company: "NVIDIA",
      modelName: "RTX 4060 Ti",
      vram: "8 GB",
      powerConsumption: 160,
      specs: [
        "4352 CUDA-ядер",
        "Видеопамять: 8 GB GDDR6",
        "Ширина шины: 128-бит",
        "Пропускная способность: 288 ГБ/с (PCIe 4.0)",
        "Потребление: 160 Вт"
      ],
      avgPrice: 35000,
    },
    {
      model: "NVIDIA GeForce RTX 4070",
      company: "NVIDIA",
      modelName: "RTX 4070",
      vram: "12 GB",
      powerConsumption: 200,
      specs: [
        "5888 CUDA-ядер",
        "Видеопамять: 12 GB GDDR6X",
        "Ширина шины: 192-бит",
        "Пропускная способность: 504 ГБ/с (PCIe 4.0)",
        "Потребление: 200 Вт"
      ],
      avgPrice: 55000,
    },
    {
      model: "NVIDIA GeForce RTX 4070 Ti",
      company: "NVIDIA",
      modelName: "RTX 4070 Ti",
      vram: "12 GB",
      powerConsumption: 285,
      specs: [
        "7680 CUDA-ядер",
        "Видеопамять: 12 GB GDDR6X",
        "Ширина шины: 192-бит",
        "Пропускная способность: 504 ГБ/с (PCIe 4.0)",
        "Потребление: 285 Вт"
      ],
      avgPrice: 70000,
    },
    {
      model: "NVIDIA GeForce RTX 4080",
      company: "NVIDIA",
      modelName: "RTX 4080",
      vram: "16 GB",
      powerConsumption: 320,
      specs: [
        "9728 CUDA-ядер",
        "Видеопамять: 16 GB GDDR6X",
        "Ширина шины: 256-бит",
        "Пропускная способность: 716 ГБ/с (PCIe 4.0)",
        "Потребление: 320 Вт"
      ],
      avgPrice: 105000,
    },
    {
      model: "NVIDIA GeForce RTX 4080 Super",
      company: "NVIDIA",
      modelName: "RTX 4080 Super",
      vram: "16 GB",
      powerConsumption: 320,
      specs: [
        "10240 CUDA-ядер",
        "Видеопамять: 16 GB GDDR6X",
        "Ширина шины: 256-бит",
        "Пропускная способность: 736 ГБ/с (PCIe 4.0)",
        "Потребление: 320 Вт"
      ],
      avgPrice: 115000,
    },
    {
      model: "NVIDIA GeForce RTX 4090",
      company: "NVIDIA",
      modelName: "RTX 4090",
      vram: "24 GB",
      powerConsumption: 450,
      specs: [
        "16384 CUDA-ядер",
        "Видеопамять: 24 GB GDDR6X",
        "Ширина шины: 384-бит",
        "Пропускная способность: 1008 ГБ/с (PCIe 4.0)",
        "Потребление: 450 Вт"
      ],
      avgPrice: 160000,
    },
    {
      model: "NVIDIA GeForce RTX 4090 D",
      company: "NVIDIA",
      modelName: "RTX 4090 D",
      vram: "24 GB",
      powerConsumption: 425,
      specs: [
        "14592 CUDA-ядер",
        "Видеопамять: 24 GB GDDR6X",
        "Ширина шины: 384-бит",
        "Пропускная способность: 1008 ГБ/с (PCIe 4.0)",
        "Потребление: 425 Вт"
      ],
      avgPrice: 150000,
    },
    {
      model: "NVIDIA GeForce RTX 5090",
      company: "NVIDIA",
      modelName: "RTX 5090",
      vram: "32 GB",
      powerConsumption: 500,
      specs: [
        "21760 CUDA-ядер",
        "Видеопамять: 32 GB GDDR7",
        "Ширина шины: 512-бит",
        "Пропускная способность: 1500 ГБ/с (PCIe 5.0)",
        "Потребление: 500 Вт"
      ],
      avgPrice: 250000,
    },
    // ========== AMD ==========
    {
      model: "AMD Radeon RX 7600",
      company: "AMD",
      modelName: "RX 7600",
      vram: "8 GB",
      powerConsumption: 165,
      specs: [
        "2048 потоковых процессоров",
        "Видеопамять: 8 GB GDDR6",
        "Ширина шины: 128-бит",
        "Пропускная способность: 288 ГБ/с (PCIe 4.0)",
        "Потребление: 165 Вт"
      ],
      avgPrice: 28000,
    },
    {
      model: "AMD Radeon RX 7600 XT",
      company: "AMD",
      modelName: "RX 7600 XT",
      vram: "16 GB",
      powerConsumption: 190,
      specs: [
        "2048 потоковых процессоров",
        "Видеопамять: 16 GB GDDR6",
        "Ширина шины: 128-бит",
        "Пропускная способность: 288 ГБ/с (PCIe 4.0)",
        "Потребление: 190 Вт"
      ],
      avgPrice: 33000,
    },
    {
      model: "AMD Radeon RX 7700 XT",
      company: "AMD",
      modelName: "RX 7700 XT",
      vram: "12 GB",
      powerConsumption: 245,
      specs: [
        "3456 потоковых процессоров",
        "Видеопамять: 12 GB GDDR6",
        "Ширина шины: 192-бит",
        "Пропускная способность: 432 ГБ/с (PCIe 4.0)",
        "Потребление: 245 Вт"
      ],
      avgPrice: 42000,
    },
    {
      model: "AMD Radeon RX 7800 XT",
      company: "AMD",
      modelName: "RX 7800 XT",
      vram: "16 GB",
      powerConsumption: 263,
      specs: [
        "3840 потоковых процессоров",
        "Видеопамять: 16 GB GDDR6",
        "Ширина шины: 256-бит",
        "Пропускная способность: 624 ГБ/с (PCIe 4.0)",
        "Потребление: 263 Вт"
      ],
      avgPrice: 55000,
    },
    {
      model: "AMD Radeon RX 7900 GRE",
      company: "AMD",
      modelName: "RX 7900 GRE",
      vram: "16 GB",
      powerConsumption: 260,
      specs: [
        "5120 потоковых процессоров",
        "Видеопамять: 16 GB GDDR6",
        "Ширина шины: 256-бит",
        "Пропускная способность: 576 ГБ/с (PCIe 4.0)",
        "Потребление: 260 Вт"
      ],
      avgPrice: 65000,
    },
    {
      model: "AMD Radeon RX 7900 XT",
      company: "AMD",
      modelName: "RX 7900 XT",
      vram: "20 GB",
      powerConsumption: 300,
      specs: [
        "5376 потоковых процессоров",
        "Видеопамять: 20 GB GDDR6",
        "Ширина шины: 320-бит",
        "Пропускная способность: 800 ГБ/с (PCIe 4.0)",
        "Потребление: 300 Вт"
      ],
      avgPrice: 85000,
    },
    {
      model: "AMD Radeon RX 7900 XTX",
      company: "AMD",
      modelName: "RX 7900 XTX",
      vram: "24 GB",
      powerConsumption: 355,
      specs: [
        "6144 потоковых процессоров",
        "Видеопамять: 24 GB GDDR6",
        "Ширина шины: 384-бит",
        "Пропускная способность: 960 ГБ/с (PCIe 4.0)",
        "Потребление: 355 Вт"
      ],
      avgPrice: 105000,
    },
  ],
  MB: [
    {
      model: "ASUS ROG Maximus Z790 Hero",
      company: "ASUS",
      chipset: "Z790",
      ddr: "DDR5",
      socket: "LGA1700",
      formFactor: "ATX",
      ramSlots: 4,
      specs: ["Intel Z790", "ATX", "DDR5", "4 слота", "LGA1700", "PCIe 5.0", "Wi-Fi 6E", "M.2", "SATA"],
      avgPrice: 65000
    },
    {
      model: "MSI MPG Z790 Carbon WiFi",
      company: "MSI",
      chipset: "Z790",
      ddr: "DDR5",
      socket: "LGA1700",
      formFactor: "ATX",
      ramSlots: 4,
      specs: ["Intel Z790", "ATX", "DDR5", "4 слота", "LGA1700", "PCIe 5.0", "RGB", "M.2", "SATA"],
      avgPrice: 48000
    },
    {
      model: "Gigabyte Z790 AORUS Elite AX",
      company: "Gigabyte",
      chipset: "Z790",
      ddr: "DDR5",
      socket: "LGA1700",
      formFactor: "ATX",
      ramSlots: 4,
      specs: ["Intel Z790", "ATX", "DDR5", "4 слота", "LGA1700", "PCIe 5.0", "2.5Gb LAN", "M.2", "SATA"],
      avgPrice: 35000
    },
    {
      model: "ASUS TUF Gaming B760-Plus WiFi",
      company: "ASUS",
      chipset: "B760",
      ddr: "DDR5",
      socket: "LGA1700",
      formFactor: "ATX",
      ramSlots: 4,
      specs: ["Intel B760", "ATX", "DDR5", "4 слота", "LGA1700", "PCIe 5.0 x16", "для i5/i7", "M.2", "SATA"],
      avgPrice: 22000
    },
    {
      model: "MSI PRO B760M-A WiFi",
      company: "MSI",
      chipset: "B760",
      ddr: "DDR5",
      socket: "LGA1700",
      formFactor: "Micro-ATX",
      ramSlots: 2,
      specs: ["Intel B760", "mATX", "DDR5", "2 слота", "LGA1700", "2.5Gb LAN", "бюджетный", "M.2", "SATA"],
      avgPrice: 15000
    },
    {
      model: "ASUS Prime Z790-P (DDR4)",
      company: "ASUS",
      chipset: "Z790",
      ddr: "DDR4",
      socket: "LGA1700",
      formFactor: "ATX",
      ramSlots: 4,
      specs: ["Intel Z790", "ATX", "DDR4", "4 слота", "LGA1700", "PCIe 5.0", "для старой памяти", "M.2", "SATA"],
      avgPrice: 25000
    },
    {
      model: "MSI PRO Z790-A (DDR4)",
      company: "MSI",
      chipset: "Z790",
      ddr: "DDR4",
      socket: "LGA1700",
      formFactor: "ATX",
      ramSlots: 4,
      specs: ["Intel Z790", "ATX", "DDR4", "4 слота", "LGA1700", "PCIe 5.0", "USB 3.2 Gen2", "M.2", "SATA"],
      avgPrice: 24000
    },
    {
      model: "Gigabyte B760M DS3H (DDR4)",
      company: "Gigabyte",
      chipset: "B760",
      ddr: "DDR4",
      socket: "LGA1700",
      formFactor: "Micro-ATX",
      ramSlots: 2,
      specs: ["Intel B760", "mATX", "DDR4", "2 слота", "LGA1700", "PCIe 4.0", "очень популярна", "M.2", "SATA"],
      avgPrice: 11000
    },
    {
      model: "ASUS ROG Maximus Z890 Hero",
      company: "ASUS",
      chipset: "Z890",
      ddr: "DDR5",
      socket: "LGA1851",
      formFactor: "ATX",
      ramSlots: 4,
      specs: ["Intel Z890", "ATX", "DDR5", "4 слота", "LGA1851", "PCIe 5.0", "Thunderbolt 4", "M.2", "SATA"],
      avgPrice: 75000
    },
    {
      model: "MSI MPG Z890 Carbon WiFi",
      company: "MSI",
      chipset: "Z890",
      ddr: "DDR5",
      socket: "LGA1851",
      formFactor: "ATX",
      ramSlots: 4,
      specs: ["Intel Z890", "ATX", "DDR5", "4 слота", "LGA1851", "PCIe 5.0", "Wi-Fi 7", "M.2", "SATA"],
      avgPrice: 60000
    },
    {
      model: "Gigabyte Z890 AORUS Elite",
      company: "Gigabyte",
      chipset: "Z890",
      ddr: "DDR5",
      socket: "LGA1851",
      formFactor: "ATX",
      ramSlots: 4,
      specs: ["Intel Z890", "ATX", "DDR5", "4 слота", "LGA1851", "5Gb LAN", "RGB Fusion", "M.2", "SATA"],
      avgPrice: 45000
    },
    {
      model: "ASUS ROG Crosshair X870E Hero",
      company: "ASUS",
      chipset: "X870E",
      ddr: "DDR5",
      socket: "AM5",
      formFactor: "ATX",
      ramSlots: 4,
      specs: ["AMD X870E", "ATX", "DDR5", "4 слота", "AM5", "PCIe 5.0", "Wi-Fi 7", "M.2", "SATA"],
      avgPrice: 74990
    },
    {
      model: "MSI MPG X870E Carbon WiFi",
      company: "MSI",
      chipset: "X870E",
      ddr: "DDR5",
      socket: "AM5",
      formFactor: "ATX",
      ramSlots: 4,
      specs: ["AMD X870E", "ATX", "DDR5", "4 слота", "AM5", "PCIe 5.0", "USB4", "M.2", "SATA"],
      avgPrice: 65000
    },
    {
      model: "Gigabyte X870E AORUS Master",
      company: "Gigabyte",
      chipset: "X870E",
      ddr: "DDR5",
      socket: "AM5",
      formFactor: "ATX",
      ramSlots: 4,
      specs: ["AMD X870E", "ATX", "DDR5", "4 слота", "AM5", "PCIe 5.0", "5Gb LAN", "M.2", "SATA"],
      avgPrice: 62000
    },
    {
      model: "ASUS ROG Strix B650-A Gaming WiFi",
      company: "ASUS",
      chipset: "B650",
      ddr: "DDR5",
      socket: "AM5",
      formFactor: "ATX",
      ramSlots: 4,
      specs: ["AMD B650", "ATX", "DDR5", "4 слота", "AM5", "PCIe 5.0 x16", "популярная", "M.2", "SATA"],
      avgPrice: 22000
    },
    {
      model: "MSI B650 Tomahawk WiFi",
      company: "MSI",
      chipset: "B650",
      ddr: "DDR5",
      socket: "AM5",
      formFactor: "ATX",
      ramSlots: 4,
      specs: ["AMD B650", "ATX", "DDR5", "4 слота", "AM5", "PCIe 4.0", "отличный VRM", "M.2", "SATA"],
      avgPrice: 21000
    },
    {
      model: "Gigabyte B650 AORUS Elite AX",
      company: "Gigabyte",
      chipset: "B650",
      ddr: "DDR5",
      socket: "AM5",
      formFactor: "ATX",
      ramSlots: 4,
      specs: ["AMD B650", "ATX", "DDR5", "4 слота", "AM5", "PCIe 5.0 M.2", "Wi-Fi 6E", "M.2", "SATA"],
      avgPrice: 20000
    },
    {
      model: "ASRock B650M Pro RS WiFi",
      company: "ASRock",
      chipset: "B650",
      ddr: "DDR5",
      socket: "AM5",
      formFactor: "Micro-ATX",
      ramSlots: 2,
      specs: ["AMD B650", "mATX", "DDR5", "2 слота", "AM5", "PCIe 5.0", "бюджетная", "M.2", "SATA"],
      avgPrice: 15000
    },
    {
      model: "ASUS PRIME B650M-A II",
      company: "ASUS",
      chipset: "B650",
      ddr: "DDR5",
      socket: "AM5",
      formFactor: "Micro-ATX",
      ramSlots: 2,
      specs: ["AMD B650", "mATX", "DDR5", "2 слота", "AM5", "PCIe 4.0", "начальный уровень", "M.2", "SATA"],
      avgPrice: 12000
    },
    {
      model: "Gigabyte B850 AORUS Elite (предполагаемая)",
      company: "Gigabyte",
      chipset: "B850",
      ddr: "DDR5",
      socket: "AM5",
      formFactor: "ATX",
      ramSlots: 4,
      specs: ["AMD B850", "ATX", "DDR5", "4 слота", "AM5", "PCIe 5.0", "USB 3.2 Gen2x2", "M.2", "SATA"],
      avgPrice: 26000
    }
  ],
  ОЗУ: [
    {
      "model": "Corsair Vengeance LPX 16GB (2x8) DDR4-3200",
      "company": "Corsair",
      "capacity": "16 ГБ",
      "speed": 3200,
      "ddr": "DDR4",
      "latency": "CL16",
      "specs": ["3200 МГц", "DDR4", "16 ГБ (2x8)", "Низкий профиль"],
      "avgPrice": 9190
    },
    {
      "model": "Kingston FURY Beast 16GB (2x8) DDR4-3200",
      "company": "Kingston",
      "capacity": "16 ГБ",
      "speed": 3200,
      "ddr": "DDR4",
      "latency": "CL16",
      "specs": ["3200 МГц", "DDR4", "16 ГБ (2x8)", "Бюджетный"],
      "avgPrice": 5071
    },
    {
      "model": "G.Skill Aegis 16GB (2x8) DDR4-3200",
      "company": "G.Skill",
      "capacity": "16 ГБ",
      "speed": 3200,
      "ddr": "DDR4",
      "latency": "CL16",
      "specs": ["3200 МГц", "DDR4", "16 ГБ (2x8)", "Бюджетный"],
      "avgPrice": 6500
    },
    {
      "model": "Corsair Vengeance RGB Pro 16GB (2x8) DDR4-3200",
      "company": "Corsair",
      "capacity": "16 ГБ",
      "speed": 3200,
      "ddr": "DDR4",
      "latency": "CL16",
      "specs": ["3200 МГц", "DDR4", "16 ГБ (2x8)", "RGB подсветка"],
      "avgPrice": 10500
    },
    {
      "model": "Kingston FURY Renegade 32GB (2x16) DDR4-3600",
      "company": "Kingston",
      "capacity": "32 ГБ",
      "speed": 3600,
      "ddr": "DDR4",
      "latency": "CL18",
      "specs": ["3600 МГц", "DDR4", "32 ГБ (2x16)", "Радиатор"],
      "avgPrice": 76570
    },
    {
      "model": "G.Skill Trident Z Neo 32GB (2x16) DDR4-3600",
      "company": "G.Skill",
      "capacity": "32 ГБ",
      "speed": 3600,
      "ddr": "DDR4",
      "latency": "CL16",
      "specs": ["3600 МГц", "DDR4", "32 ГБ (2x16)", "RGB подсветка"],
      "avgPrice": 15000
    },
    {
      "model": "Patriot Viper Steel 16GB (2x8) DDR4-3200",
      "company": "Patriot",
      "capacity": "16 ГБ",
      "speed": 3200,
      "ddr": "DDR4",
      "latency": "CL16",
      "specs": ["3200 МГц", "DDR4", "16 ГБ (2x8)", "Агрессивный дизайн"],
      "avgPrice": 8500
    },
    {
      "model": "Crucial Ballistix 16GB (2x8) DDR4-3200",
      "company": "Crucial",
      "capacity": "16 ГБ",
      "speed": 3200,
      "ddr": "DDR4",
      "latency": "CL16",
      "specs": ["3200 МГц", "DDR4", "16 ГБ (2x8)", "Радиатор"],
      "avgPrice": 7308
    },
    {
      "model": "HyperX Fury 16GB (2x8) DDR4-3200",
      "company": "Kingston",
      "capacity": "16 ГБ",
      "speed": 3200,
      "ddr": "DDR4",
      "latency": "CL16",
      "specs": ["3200 МГц", "DDR4", "16 ГБ (2x8)", "Надежный"],
      "avgPrice": 10000
    },
    {
      "model": "ADATA XPG Spectrix D60G 16GB (2x8) DDR4-3200",
      "company": "ADATA",
      "capacity": "16 ГБ",
      "speed": 3200,
      "ddr": "DDR4",
      "latency": "CL16",
      "specs": ["3200 МГц", "DDR4", "16 ГБ (2x8)", "RGB подсветка"],
      "avgPrice": 17822
    },
    {
      "model": "Corsair Vengeance 32GB (2x16) DDR5-5600",
      "company": "Corsair",
      "capacity": "32 ГБ",
      "speed": 5600,
      "ddr": "DDR5",
      "latency": "CL36",
      "specs": ["5600 МГц", "DDR5", "32 ГБ (2x16)", "Высокая производительность"],
      "avgPrice": 39066
    },
    {
      "model": "Kingston FURY Beast 32GB (2x16) DDR5-6000",
      "company": "Kingston",
      "capacity": "32 ГБ",
      "speed": 6000,
      "ddr": "DDR5",
      "latency": "CL36",
      "specs": ["6000 МГц", "DDR5", "32 ГБ (2x16)", "EXPO профиль"],
      "avgPrice": 48500
    },
    {
      "model": "G.Skill Trident Z5 RGB 32GB (2x16) DDR5-6000",
      "company": "G.Skill",
      "capacity": "32 ГБ",
      "speed": 6000,
      "ddr": "DDR5",
      "latency": "CL36",
      "specs": ["6000 МГц", "DDR5", "32 ГБ (2x16)", "RGB подсветка"],
      "avgPrice": 50060
    },
    {
      "model": "Corsair Dominator Platinum RGB 32GB (2x16) DDR5-5600",
      "company": "Corsair",
      "capacity": "32 ГБ",
      "speed": 5600,
      "ddr": "DDR5",
      "latency": "CL40",
      "specs": ["5600 МГц", "DDR5", "32 ГБ (2x16)", "RGB подсветка"],
      "avgPrice": 50900
    },
    {
      "model": "G.Skill Trident Z5 Neo RGB 32GB (2x16) DDR5-6000",
      "company": "G.Skill",
      "capacity": "32 ГБ",
      "speed": 6000,
      "ddr": "DDR5",
      "latency": "CL30",
      "specs": ["6000 МГц", "DDR5", "32 ГБ (2x16)", "RGB подсветка"],
      "avgPrice": 13766
    },
    {
      "model": "Patriot Viper Venom 32GB (2x16) DDR5-5600",
      "company": "Patriot",
      "capacity": "32 ГБ",
      "speed": 5600,
      "ddr": "DDR5",
      "latency": "CL36",
      "specs": ["5600 МГц", "DDR5", "32 ГБ (2x16)", "Радиатор"],
      "avgPrice": 51349
    },
    {
      "model": "TeamGroup T-Force Delta RGB 32GB (2x16) DDR5-6000",
      "company": "TeamGroup",
      "capacity": "32 ГБ",
      "speed": 6000,
      "ddr": "DDR5",
      "latency": "CL38",
      "specs": ["6000 МГц", "DDR5", "32 ГБ (2x16)", "RGB подсветка"],
      "avgPrice": 12000
    },
    {
      "model": "Kingston FURY Renegade 64GB (2x32) DDR5-6400",
      "company": "Kingston",
      "capacity": "64 ГБ",
      "speed": 6400,
      "ddr": "DDR5",
      "latency": "CL32",
      "specs": ["6400 МГц", "DDR5", "64 ГБ (2x32)", "RGB подсветка"],
      "avgPrice": 109800
    },
    {
      "model": "Corsair Vengeance RGB 32GB (2x16) DDR5-6000",
      "company": "Corsair",
      "capacity": "32 ГБ",
      "speed": 6000,
      "ddr": "DDR5",
      "latency": "CL36",
      "specs": ["6000 МГц", "DDR5", "32 ГБ (2x16)", "RGB подсветка"],
      "avgPrice": 59704
    },
    {
      "model": "ADATA XPG Lancer 32GB (2x16) DDR5-5600",
      "company": "ADATA",
      "capacity": "32 ГБ",
      "speed": 5600,
      "ddr": "DDR5",
      "latency": "CL46",
      "specs": ["5600 МГц", "DDR5", "32 ГБ (2x16)", "Радиатор"],
      "avgPrice": 28419
    }
  ],
  PSU: [
    {
      "model": "be quiet! Pure Power 13 M 650W",
      "company": "be quiet!",
      "wattage": 650,
      "efficiency": "80+ Gold",
      "modularity": "Модульный",
      "specs": ["650 Вт", "80+ Gold", "ATX 3.1", "Полностью модульный"],
      "avgPrice": 8990
    },
    {
      "model": "Corsair RM750e",
      "company": "Corsair",
      "wattage": 750,
      "efficiency": "80+ Gold",
      "modularity": "Модульный",
      "specs": ["750 Вт", "80+ Gold", "ATX 3.1/PCIe 5.1", "Надёжный"],
      "avgPrice": 11500
    },
    {
      "model": "Cooler Master MWE Gold 850 V3",
      "company": "Cooler Master",
      "wattage": 850,
      "efficiency": "80+ Gold",
      "modularity": "Модульный",
      "specs": ["850 Вт", "80+ Gold", "ATX 3.1", "Полностью модульный"],
      "avgPrice": 10500
    },
    {
      "model": "be quiet! Dark Power 13 1000W",
      "company": "be quiet!",
      "wattage": 1000,
      "efficiency": "80+ Gold",
      "modularity": "Модульный",
      "specs": ["1000 Вт", "80+ Gold", "Тихая работа", "Premium-класс"],
      "avgPrice": 48000
    },
    {
      "model": "1stPlayer NGDP Gold 850W",
      "company": "1stPlayer",
      "wattage": 850,
      "efficiency": "80+ Gold",
      "modularity": "Модульный",
      "specs": ["850 Вт", "80+ Gold", "ATX 3.1", "Лучшее соотношение цена/качество"],
      "avgPrice": 9500
    },
    {
      "model": "Deepcool PQ1000P",
      "company": "Deepcool",
      "wattage": 1000,
      "efficiency": "80+ Platinum",
      "modularity": "Модульный",
      "specs": ["1000 Вт", "80+ Platinum", "ATX 3.1", "12 лет гарантии"],
      "avgPrice": 14000
    },
    {
      "model": "Corsair RM850e",
      "company": "Corsair",
      "wattage": 850,
      "efficiency": "80+ Gold",
      "modularity": "Модульный",
      "specs": ["850 Вт", "80+ Gold", "ATX 3.1", "Тихая работа"],
      "avgPrice": 11800
    },
    {
      "model": "MSI MPG A750GF",
      "company": "MSI",
      "wattage": 750,
      "efficiency": "80+ Gold",
      "modularity": "Модульный",
      "specs": ["750 Вт", "80+ Gold", "Модульные кабели", "Японские конденсаторы"],
      "avgPrice": 9000
    },
    {
      "model": "Seasonic Focus GX-850",
      "company": "Seasonic",
      "wattage": 850,
      "efficiency": "80+ Gold",
      "modularity": "Модульный",
      "specs": ["850 Вт", "80+ Gold", "ATX 3.1", "10 лет гарантии"],
      "avgPrice": 15000
    },
    {
      "model": "XPG Core Reactor 650W",
      "company": "XPG",
      "wattage": 650,
      "efficiency": "80+ Gold",
      "modularity": "Модульный",
      "specs": ["650 Вт", "80+ Gold", "Японские конденсаторы", "Тихий вентилятор"],
      "avgPrice": 11000
    },
    {
      "model": "be quiet! Straight Power 12 750W",
      "company": "be quiet!",
      "wattage": 750,
      "efficiency": "80+ Gold",
      "modularity": "Модульный",
      "specs": ["750 Вт", "80+ Gold", "Тихая работа", "Для мощных сборок"],
      "avgPrice": 14800
    },
    {
      "model": "Cooler Master MWE 500W",
      "company": "Cooler Master",
      "wattage": 500,
      "efficiency": "80+",
      "modularity": "Немодульный",
      "specs": ["500 Вт", "80+ White", "Бюджетный", "Надёжный"],
      "avgPrice": 4000
    },
    {
      "model": "Chieftec Polaris PPS-750FC",
      "company": "Chieftec",
      "wattage": 750,
      "efficiency": "80+ Gold",
      "modularity": "Модульный",
      "specs": ["750 Вт", "80+ Gold", "Модульный", "Хорошая сборка"],
      "avgPrice": 8000
    },
    {
      "model": "Deepcool PK600D",
      "company": "Deepcool",
      "wattage": 600,
      "efficiency": "80+ Bronze",
      "modularity": "Немодульный",
      "specs": ["600 Вт", "80+ Bronze", "Бюджетный", "Популярное решение"],
      "avgPrice": 4500
    },
    {
      "model": "Zalman 850W ATX3.0",
      "company": "Zalman",
      "wattage": 850,
      "efficiency": "80+ Gold",
      "modularity": "Модульный",
      "specs": ["850 Вт", "80+ Gold", "ATX 3.0", "Хорошая цена"],
      "avgPrice": 9000
    },
    {
      "model": "Gigabyte UD750GM",
      "company": "Gigabyte",
      "wattage": 750,
      "efficiency": "80+ Gold",
      "modularity": "Модульный",
      "specs": ["750 Вт", "80+ Gold", "Модульный", "Тихий"],
      "avgPrice": 8500
    },
    {
      "model": "be quiet! System Power 10 550W",
      "company": "be quiet!",
      "wattage": 550,
      "efficiency": "80+ Bronze",
      "modularity": "Немодульный",
      "specs": ["550 Вт", "80+ Bronze", "Надёжный", "Тихий"],
      "avgPrice": 6000
    },
    {
      "model": "Corsair CX550M",
      "company": "Corsair",
      "wattage": 550,
      "efficiency": "80+ Bronze",
      "modularity": "Полумодульный",
      "specs": ["550 Вт", "80+ Bronze", "Полумодульный", "Качественные компоненты"],
      "avgPrice": 6500
    },
    {
      "model": "Thermaltake Toughpower PF3 850W",
      "company": "Thermaltake",
      "wattage": 850,
      "efficiency": "80+ Platinum",
      "modularity": "Модульный",
      "specs": ["850 Вт", "80+ Platinum", "ATX 3.0", "Высокая эффективность"],
      "avgPrice": 19000
    },
    {
      "model": "Deepcool DQ750-M-V2L",
      "company": "Deepcool",
      "wattage": 750,
      "efficiency": "80+ Gold",
      "modularity": "Модульный",
      "specs": ["750 Вт", "80+ Gold", "Модульный", "Тихий вентилятор"],
      "avgPrice": 8500
    }
  ],
  SSD: [
    {
      "model": "Samsung 980 Pro 1TB NVMe M.2",
      "company": "Samsung",
      "capacity": "1 ТБ",
      "interface": "NVMe PCIe 4.0",
      "speed": "7000/5000 MB/s",
      "formFactor": "M.2 2280",
      "specs": ["1 ТБ", "NVMe PCIe 4.0", "чтение 7000 МБ/с", "запись 5000 МБ/с"],
      "avgPrice": 12990
    },
    {
      "model": "Samsung 990 Pro 1TB NVMe M.2",
      "company": "Samsung",
      "capacity": "1 ТБ",
      "interface": "NVMe PCIe 4.0",
      "speed": "7450/6900 MB/s",
      "formFactor": "M.2 2280",
      "specs": ["1 ТБ", "NVMe PCIe 4.0", "чтение 7450 МБ/с", "запись 6900 МБ/с", "PCIe 4.0 x4"],
      "avgPrice": 15990
    },
    {
      "model": "Western Digital Black SN850 1TB NVMe M.2",
      "company": "Western Digital",
      "capacity": "1 ТБ",
      "interface": "NVMe PCIe 4.0",
      "speed": "7000/5300 MB/s",
      "formFactor": "M.2 2280",
      "specs": ["1 ТБ", "NVMe PCIe 4.0", "чтение 7000 МБ/с", "запись 5300 МБ/с"],
      "avgPrice": 13990
    },
    {
      "model": "Kingston KC3000 1TB NVMe M.2",
      "company": "Kingston",
      "capacity": "1 ТБ",
      "interface": "NVMe PCIe 4.0",
      "speed": "7000/6000 MB/s",
      "formFactor": "M.2 2280",
      "specs": ["1 ТБ", "NVMe PCIe 4.0", "чтение 7000 МБ/с", "запись 6000 МБ/с"],
      "avgPrice": 11990
    },
    {
      "model": "Crucial P5 Plus 1TB NVMe M.2",
      "company": "Crucial",
      "capacity": "1 ТБ",
      "interface": "NVMe PCIe 4.0",
      "speed": "6600/5000 MB/s",
      "formFactor": "M.2 2280",
      "specs": ["1 ТБ", "NVMe PCIe 4.0", "чтение 6600 МБ/с", "запись 5000 МБ/с"],
      "avgPrice": 10990
    },
    {
      "model": "Samsung 970 Evo Plus 1TB NVMe M.2",
      "company": "Samsung",
      "capacity": "1 ТБ",
      "interface": "NVMe PCIe 3.0",
      "speed": "3500/3300 MB/s",
      "formFactor": "M.2 2280",
      "specs": ["1 ТБ", "NVMe PCIe 3.0", "чтение 3500 МБ/с", "запись 3300 МБ/с"],
      "avgPrice": 9990
    },
    {
      "model": "WD Blue SN580 1TB NVMe M.2",
      "company": "Western Digital",
      "capacity": "1 ТБ",
      "interface": "NVMe PCIe 4.0",
      "speed": "4150/4150 MB/s",
      "formFactor": "M.2 2280",
      "specs": ["1 ТБ", "NVMe PCIe 4.0", "чтение 4150 МБ/с", "запись 4150 МБ/с", "без DRAM"],
      "avgPrice": 7990
    },
    {
      "model": "Kingston NV2 1TB NVMe M.2",
      "company": "Kingston",
      "capacity": "1 ТБ",
      "interface": "NVMe PCIe 4.0",
      "speed": "3500/2100 MB/s",
      "formFactor": "M.2 2280",
      "specs": ["1 ТБ", "NVMe PCIe 4.0", "чтение 3500 МБ/с", "запись 2100 МБ/с", "бюджетный"],
      "avgPrice": 6490
    },
    {
      "model": "Crucial MX500 1TB 2.5\" SATA",
      "company": "Crucial",
      "capacity": "1 ТБ",
      "interface": "SATA III",
      "speed": "560/510 MB/s",
      "formFactor": "2.5\"",
      "specs": ["1 ТБ", "SATA III", "чтение 560 МБ/с", "запись 510 МБ/с", "2.5\""],
      "avgPrice": 8990
    },
    {
      "model": "Samsung 870 Evo 1TB 2.5\" SATA",
      "company": "Samsung",
      "capacity": "1 ТБ",
      "interface": "SATA III",
      "speed": "560/530 MB/s",
      "formFactor": "2.5\"",
      "specs": ["1 ТБ", "SATA III", "чтение 560 МБ/с", "запись 530 МБ/с"],
      "avgPrice": 10500
    },
    {
      "model": "ADATA XPG Gammix S70 Blade 1TB NVMe M.2",
      "company": "ADATA",
      "capacity": "1 ТБ",
      "interface": "NVMe PCIe 4.0",
      "speed": "7400/5500 MB/s",
      "formFactor": "M.2 2280",
      "specs": ["1 ТБ", "NVMe PCIe 4.0", "чтение 7400 МБ/с", "запись 5500 МБ/с", "радиатор"],
      "avgPrice": 12990
    },
    {
      "model": "Sabrent Rocket 4 Plus 1TB NVMe M.2",
      "company": "Sabrent",
      "capacity": "1 ТБ",
      "interface": "NVMe PCIe 4.0",
      "speed": "7100/6600 MB/s",
      "formFactor": "M.2 2280",
      "specs": ["1 ТБ", "NVMe PCIe 4.0", "чтение 7100 МБ/с", "запись 6600 МБ/с"],
      "avgPrice": 13990
    },
    {
      "model": "TeamGroup MP44L 1TB NVMe M.2",
      "company": "TeamGroup",
      "capacity": "1 ТБ",
      "interface": "NVMe PCIe 4.0",
      "speed": "5000/4500 MB/s",
      "formFactor": "M.2 2280",
      "specs": ["1 ТБ", "NVMe PCIe 4.0", "чтение 5000 МБ/с", "запись 4500 МБ/с"],
      "avgPrice": 7990
    },
    {
      "model": "Corsair MP600 PRO LPX 1TB NVMe M.2",
      "company": "Corsair",
      "capacity": "1 ТБ",
      "interface": "NVMe PCIe 4.0",
      "speed": "7100/5800 MB/s",
      "formFactor": "M.2 2280",
      "specs": ["1 ТБ", "NVMe PCIe 4.0", "чтение 7100 МБ/с", "запись 5800 МБ/с", "низкопрофильный радиатор"],
      "avgPrice": 14990
    },
    {
      "model": "Western Digital Black SN770 1TB NVMe M.2",
      "company": "Western Digital",
      "capacity": "1 ТБ",
      "interface": "NVMe PCIe 4.0",
      "speed": "5150/4900 MB/s",
      "formFactor": "M.2 2280",
      "specs": ["1 ТБ", "NVMe PCIe 4.0", "чтение 5150 МБ/с", "запись 4900 МБ/с", "без DRAM"],
      "avgPrice": 8990
    },
    {
      "model": "Kingston Fury Renegade 2TB NVMe M.2",
      "company": "Kingston",
      "capacity": "2 ТБ",
      "interface": "NVMe PCIe 4.0",
      "speed": "7300/7000 MB/s",
      "formFactor": "M.2 2280",
      "specs": ["2 ТБ", "NVMe PCIe 4.0", "чтение 7300 МБ/с", "запись 7000 МБ/с"],
      "avgPrice": 19990
    },
    {
      "model": "Samsung 990 Pro 2TB NVMe M.2",
      "company": "Samsung",
      "capacity": "2 ТБ",
      "interface": "NVMe PCIe 4.0",
      "speed": "7450/6900 MB/s",
      "formFactor": "M.2 2280",
      "specs": ["2 ТБ", "NVMe PCIe 4.0", "чтение 7450 МБ/с", "запись 6900 МБ/с"],
      "avgPrice": 26990
    },
    {
      "model": "Crucial P3 Plus 2TB NVMe M.2",
      "company": "Crucial",
      "capacity": "2 ТБ",
      "interface": "NVMe PCIe 4.0",
      "speed": "5000/4200 MB/s",
      "formFactor": "M.2 2280",
      "specs": ["2 ТБ", "NVMe PCIe 4.0", "чтение 5000 МБ/с", "запись 4200 МБ/с", "QLC"],
      "avgPrice": 14990
    },
    {
      "model": "WD Black SN850X 2TB NVMe M.2",
      "company": "Western Digital",
      "capacity": "2 ТБ",
      "interface": "NVMe PCIe 4.0",
      "speed": "7300/6600 MB/s",
      "formFactor": "M.2 2280",
      "specs": ["2 ТБ", "NVMe PCIe 4.0", "чтение 7300 МБ/с", "запись 6600 МБ/с"],
      "avgPrice": 21990
    },
    {
      "model": "Seagate FireCuda 530 4TB NVMe M.2",
      "company": "Seagate",
      "capacity": "4 ТБ",
      "interface": "NVMe PCIe 4.0",
      "speed": "7300/6900 MB/s",
      "formFactor": "M.2 2280",
      "specs": ["4 ТБ", "NVMe PCIe 4.0", "чтение 7300 МБ/с", "запись 6900 МБ/с", "ресурс 5100 TBW"],
      "avgPrice": 54990
    },
    {
      model: "Kingston A400 480GB 2.5\" SATA",
      company: "Kingston",
      capacity: "480 ГБ",
      interface: "SATA III",
      speed: "500/450 MB/s",
      formFactor: "2.5\"",
      specs: ["480 ГБ", "SATA III", "чтение 500 МБ/с", "запись 450 МБ/с", "бюджетный"],
      avgPrice: 3500
    },
    {
      model: "Western Digital Green 240GB M.2 SATA",
      company: "Western Digital",
      capacity: "240 ГБ",
      interface: "SATA III (M.2)",
      speed: "540/465 MB/s",
      formFactor: "M.2 2280",
      specs: ["240 ГБ", "M.2 SATA", "чтение 540 МБ/с", "запись 465 МБ/с"],
      avgPrice: 3100
    },
    {
      model: "Patriot P300 128GB M.2 NVMe PCIe 3.0",
      company: "Patriot",
      capacity: "128 ГБ",
      interface: "NVMe PCIe 3.0",
      speed: "1600/800 MB/s",
      formFactor: "M.2 2280",
      specs: ["128 ГБ", "NVMe PCIe 3.0", "чтение 1600 МБ/с", "запись 800 МБ/с"],
      avgPrice: 2800
    },
    {
      model: "TeamGroup MP33 256GB M.2 NVMe PCIe 3.0",
      company: "TeamGroup",
      capacity: "256 ГБ",
      interface: "NVMe PCIe 3.0",
      speed: "1800/1500 MB/s",
      formFactor: "M.2 2280",
      specs: ["256 ГБ", "NVMe PCIe 3.0", "чтение 1800 МБ/с", "запись 1500 МБ/с"],
      avgPrice: 4000
    },
    {
      model: "Samsung 970 Evo Plus 250GB NVMe M.2",
      company: "Samsung",
      capacity: "250 ГБ",
      interface: "NVMe PCIe 3.0",
      speed: "3500/2300 MB/s",
      formFactor: "M.2 2280",
      specs: ["250 ГБ", "NVMe PCIe 3.0", "чтение 3500 МБ/с", "запись 2300 МБ/с"],
      avgPrice: 5500
    },
    {
      model: "Kingston NV2 250GB NVMe PCIe 4.0",
      company: "Kingston",
      capacity: "250 ГБ",
      interface: "NVMe PCIe 4.0",
      speed: "3000/1300 MB/s",
      formFactor: "M.2 2280",
      specs: ["250 ГБ", "NVMe PCIe 4.0", "чтение 3000 МБ/с", "запись 1300 МБ/с"],
      avgPrice: 4500
    },
    {
      model: "Kingston A400 480GB 2.5\" SATA",
      company: "Kingston",
      capacity: "480 ГБ",
      interface: "SATA III",
      speed: "500/450 MB/s",
      formFactor: "2.5\"",
      specs: ["480 ГБ", "SATA III", "чтение 500 МБ/с", "запись 450 МБ/с", "бюджетный"],
      avgPrice: 3500
    },
    {
      model: "Western Digital Green 240GB M.2 SATA",
      company: "Western Digital",
      capacity: "240 ГБ",
      interface: "SATA III (M.2)",
      speed: "540/465 MB/s",
      formFactor: "M.2 2280",
      specs: ["240 ГБ", "M.2 SATA", "чтение 540 МБ/с", "запись 465 МБ/с"],
      avgPrice: 3100
    },
    {
      model: "Patriot P300 128GB M.2 NVMe PCIe 3.0",
      company: "Patriot",
      capacity: "128 ГБ",
      interface: "NVMe PCIe 3.0",
      speed: "1600/800 MB/s",
      formFactor: "M.2 2280",
      specs: ["128 ГБ", "NVMe PCIe 3.0", "чтение 1600 МБ/с", "запись 800 МБ/с"],
      avgPrice: 2800
    },
    {
      model: "TeamGroup MP33 256GB M.2 NVMe PCIe 3.0",
      company: "TeamGroup",
      capacity: "256 ГБ",
      interface: "NVMe PCIe 3.0",
      speed: "1800/1500 MB/s",
      formFactor: "M.2 2280",
      specs: ["256 ГБ", "NVMe PCIe 3.0", "чтение 1800 МБ/с", "запись 1500 МБ/с"],
      avgPrice: 4000
    },
    {
      model: "Samsung 970 Evo Plus 250GB NVMe M.2",
      company: "Samsung",
      capacity: "250 ГБ",
      interface: "NVMe PCIe 3.0",
      speed: "3500/2300 MB/s",
      formFactor: "M.2 2280",
      specs: ["250 ГБ", "NVMe PCIe 3.0", "чтение 3500 МБ/с", "запись 2300 МБ/с"],
      avgPrice: 5500
    },
    {
      model: "Kingston NV2 250GB NVMe PCIe 4.0",
      company: "Kingston",
      capacity: "250 ГБ",
      interface: "NVMe PCIe 4.0",
      speed: "3000/1300 MB/s",
      formFactor: "M.2 2280",
      specs: ["250 ГБ", "NVMe PCIe 4.0", "чтение 3000 МБ/с", "запись 1300 МБ/с"],
      avgPrice: 4500
    }
  ],
};

const workComponents = {
  CPU: [
    // Intel Xeon Scalable 4-го поколения (Sapphire Rapids) – сокет LGA4677
    {
      model: "Intel Xeon Platinum 8490H",
      company: "Intel",
      modelName: "Xeon Platinum 8490H",
      chipset: "C741",
      socket: "LGA4677",
      tdp: 350,
      avgPrice: 1250000,
      specs: [
        "60 ядер / 120 потоков",
        "1.9 ГГц (база), 3.5 ГГц (макс)",
        "Кэш L3 112.5 МБ",
        "Поддержка DDR5-4800",
        "TDP 350 Вт"
      ]
    },
    {
      model: "Intel Xeon Gold 6448Y",
      company: "Intel",
      modelName: "Xeon Gold 6448Y",
      chipset: "C741",
      socket: "LGA4677",
      tdp: 225,
      avgPrice: 650000,
      specs: [
        "32 ядра / 64 потока",
        "2.1 ГГц (база), 4.1 ГГц (макс)",
        "Кэш L3 60 МБ",
        "DDR5-4800",
        "TDP 225 Вт"
      ]
    },
    {
      model: "Intel Xeon W7-2495X",
      company: "Intel",
      modelName: "Xeon W7-2495X",
      chipset: "W790",
      socket: "LGA4677",
      tdp: 225,
      avgPrice: 280000,
      specs: [
        "24 ядра / 48 потоков",
        "2.5 ГГц (база), 4.8 ГГц (макс)",
        "Кэш L3 45 МБ",
        "DDR5-4800",
        "Разблокированный множитель"
      ]
    },
    // AMD Ryzen Threadripper 7000 (Storm Peak) – сокет sTR5
    {
      model: "AMD Ryzen Threadripper 7995WX",
      company: "AMD",
      modelName: "Threadripper 7995WX",
      chipset: "TRX50",
      socket: "sTR5",
      tdp: 350,
      avgPrice: 900000,
      specs: [
        "96 ядер / 192 потока",
        "2.5 ГГц (база), 5.1 ГГц (макс)",
        "Кэш L3 384 МБ",
        "DDR5-5200",
        "TDP 350 Вт"
      ]
    },
    {
      model: "AMD Ryzen Threadripper 7970X",
      company: "AMD",
      modelName: "Threadripper 7970X",
      chipset: "TRX50",
      socket: "sTR5",
      tdp: 350,
      avgPrice: 380000,
      specs: [
        "32 ядра / 64 потока",
        "4.0 ГГц (база), 5.3 ГГц (макс)",
        "Кэш L3 160 МБ",
        "DDR5-5200"
      ]
    },
    // AMD EPYC 9004 (Genoa) – сокет SP5
    {
      model: "AMD EPYC 9654",
      company: "AMD",
      modelName: "EPYC 9654",
      chipset: "SP5",
      socket: "SP5",
      tdp: 360,
      avgPrice: 1800000,
      specs: [
        "96 ядер / 192 потока",
        "2.4 ГГц (база), 3.7 ГГц (макс)",
        "Кэш L3 384 МБ",
        "DDR5-4800",
        "12 каналов памяти"
      ]
    }
  ],
  GPU: [
    // NVIDIA Data Center / Workstation
    {
      model: "NVIDIA H100 80GB PCIe",
      company: "NVIDIA",
      modelName: "H100",
      vram: "80 GB HBM2e",
      powerConsumption: 700,
      avgPrice: 2800000,
      specs: [
        "18432 CUDA ядер",
        "576 тензорных ядер",
        "80GB HBM2e (3.35 TB/s)",
        "Поддержка PCIe 5.0",
        "TDP 700 Вт"
      ]
    },
    {
      model: "NVIDIA A100 80GB PCIe",
      company: "NVIDIA",
      modelName: "A100",
      vram: "80 GB HBM2e",
      powerConsumption: 400,
      avgPrice: 1200000,
      specs: [
        "6912 CUDA ядер",
        "432 тензорных ядер",
        "80GB HBM2e (1.9 TB/s)",
        "PCIe 4.0",
        "Поддержка MIG"
      ]
    },
    {
      model: "NVIDIA RTX A6000 48GB",
      company: "NVIDIA",
      modelName: "RTX A6000",
      vram: "48 GB GDDR6",
      powerConsumption: 300,
      avgPrice: 400000,
      specs: [
        "10752 CUDA ядер",
        "336 тензорных ядер",
        "48GB GDDR6 ECC",
        "PCIe 4.0 x16",
        "TDP 300 Вт"
      ]
    },
    {
      model: "NVIDIA RTX A5000 24GB",
      company: "NVIDIA",
      modelName: "RTX A5000",
      vram: "24 GB GDDR6",
      powerConsumption: 250,
      avgPrice: 200000,
      specs: [
        "8192 CUDA ядер",
        "256 тензорных ядер",
        "24GB GDDR6 ECC",
        "PCIe 4.0",
        "TDP 250 Вт"
      ]
    },
    // AMD Instinct
    {
      model: "AMD Instinct MI250X OAM",
      company: "AMD",
      modelName: "MI250X",
      vram: "128 GB HBM2e",
      powerConsumption: 500,
      avgPrice: 1500000,
      specs: [
        "14 080 потоковых процессоров",
        "128GB HBM2e",
        "3.2 TB/s пропускная способность",
        "CDNA 2 архитектура"
      ]
    },
    {
      model: "AMD Radeon PRO W7900",
      company: "AMD",
      modelName: "Radeon PRO W7900",
      vram: "48 GB GDDR6",
      powerConsumption: 295,
      avgPrice: 380000,
      specs: [
        "6144 потоковых процессоров",
        "48GB GDDR6 ECC",
        "PCIe 4.0",
        "3x DisplayPort 2.1"
      ]
    }
  ],
  ОЗУ: [
    {
      model: "Samsung 64GB DDR5-4800 ECC RDIMM",
      company: "Samsung",
      capacity: "64 ГБ",
      ddr: "DDR5",
      speed: 4800,
      latency: "CL40",
      avgPrice: 55000,
      specs: ["64GB", "DDR5-4800", "ECC Registered", "2Rx4"]
    },
    {
      model: "SK Hynix 128GB DDR5-4800 ECC RDIMM",
      company: "SK Hynix",
      capacity: "128 ГБ",
      ddr: "DDR5",
      speed: 4800,
      latency: "CL40",
      avgPrice: 110000,
      specs: ["128GB", "DDR5-4800", "ECC Registered", "2Rx4"]
    },
    {
      model: "Micron 32GB DDR4-3200 ECC RDIMM",
      company: "Micron",
      capacity: "32 ГБ",
      ddr: "DDR4",
      speed: 3200,
      latency: "CL22",
      avgPrice: 20000,
      specs: ["32GB", "DDR4-3200", "ECC Registered"]
    },
    {
      model: "Kingston Server Premier 64GB DDR4-3200 ECC",
      company: "Kingston",
      capacity: "64 ГБ",
      ddr: "DDR4",
      speed: 3200,
      latency: "CL22",
      avgPrice: 38000,
      specs: ["64GB", "DDR4-3200", "ECC Registered"]
    }
  ],
  MB: [
    // LGA4677 (Intel Xeon W / Xeon Scalable)
    {
      model: "Supermicro X13SEI-F",
      company: "Supermicro",
      chipset: "C741",
      ddr: "DDR5",
      socket: "LGA4677",
      formFactor: "ATX",
      ramSlots: 8,
      avgPrice: 85000,
      specs: [
        "8 слотов DDR5 RDIMM",
        "PCIe 5.0 x16 (2 слота)",
        "2x M.2 NVMe (PCIe 5.0)",
        "SATA 3.0",
        "2x 10Gb LAN",
        "IPMI"
      ]
    },
    {
      model: "ASUS Pro WS W790-ACE",
      company: "ASUS",
      chipset: "W790",
      ddr: "DDR5",
      socket: "LGA4677",
      formFactor: "ATX",
      ramSlots: 4,
      avgPrice: 70000,
      specs: [
        "4 слота DDR5 ECC",
        "PCIe 5.0 x16 (3 слота)",
        "3x M.2 (PCIe 5.0/4.0)",
        "SATA 6Gb/s",
        "2.5Gb LAN"
      ]
    },
    // sTR5 (Threadripper 7000)
    {
      model: "ASUS Pro WS TRX50-SAGE WIFI",
      company: "ASUS",
      chipset: "TRX50",
      ddr: "DDR5",
      socket: "sTR5",
      formFactor: "ATX",
      ramSlots: 4,
      avgPrice: 80000,
      specs: [
        "4 слота DDR5 (до 8000 MT/s)",
        "PCIe 5.0 x16 (4 слота)",
        "5x M.2 (PCIe 5.0)",
        "10Gb + 2.5Gb LAN",
        "Wi-Fi 7"
      ]
    },
    // SP5 (EPYC 9004)
    {
      model: "Supermicro H13SSL-N",
      company: "Supermicro",
      chipset: "SP5",
      ddr: "DDR5",
      socket: "SP5",
      formFactor: "E-ATX",
      ramSlots: 12,
      avgPrice: 120000,
      specs: [
        "12 слотов DDR5 RDIMM (6 каналов)",
        "PCIe 5.0 x16 (3 слота)",
        "2x M.2, 8x SATA",
        "Dual 10Gb LAN",
        "IPMI"
      ]
    }
  ],
  PSU: [
    {
      model: "Seasonic Prime TX-1600",
      company: "Seasonic",
      wattage: 1600,
      efficiency: "80+ Titanium",
      modularity: "Модульный",
      avgPrice: 65000,
      specs: ["1600 Вт", "80+ Titanium", "ATX 3.0", "12 лет гарантии", "Конденсаторы 100% Japanese"]
    },
    {
      model: "Corsair AX1600i",
      company: "Corsair",
      wattage: 1600,
      efficiency: "80+ Titanium",
      modularity: "Модульный",
      avgPrice: 70000,
      specs: ["1600 Вт", "80+ Titanium", "Цифровой контроль", "ATX 3.0"]
    },
    {
      model: "Super Flower Leadex Platinum 2000W",
      company: "Super Flower",
      wattage: 2000,
      efficiency: "80+ Platinum",
      modularity: "Модульный",
      avgPrice: 120000,
      specs: ["2000 Вт", "80+ Platinum", "Для майнинга/серверов", "12VHPWR"]
    },
    {
      model: "EVGA SuperNOVA 1600 P+",
      company: "EVGA",
      wattage: 1600,
      efficiency: "80+ Platinum",
      modularity: "Модульный",
      avgPrice: 60000,
      specs: ["1600 Вт", "80+ Platinum", "ATX 3.0", "10 лет гарантии"]
    }
  ],
  SSD: [
    {
      model: "Samsung PM1735 3.2TB NVMe HHHL",
      company: "Samsung",
      capacity: "3.2 ТБ",
      interface: "NVMe PCIe 4.0",
      speed: "7000/3800 MB/s",
      formFactor: "HHHL",
      avgPrice: 120000,
      specs: ["PCIe 4.0 x8", "3.2 ТБ", "3 DWPD", "Высокая надежность"]
    },
    {
      model: "Kioxia CM6 1.6TB U.2",
      company: "Kioxia",
      capacity: "1.6 ТБ",
      interface: "NVMe PCIe 4.0",
      speed: "6800/4000 MB/s",
      formFactor: "U.2",
      avgPrice: 80000,
      specs: ["U.2 2.5\"", "3 DWPD", "Толщина 15mm"]
    },
    {
      model: "Intel Optane P5800X 800GB U.2",
      company: "Intel",
      capacity: "800 ГБ",
      interface: "NVMe PCIe 4.0",
      speed: "7200/6000 MB/s",
      formFactor: "U.2",
      avgPrice: 250000,
      specs: ["Сверхнизкая задержка", "Высокая износостойкость (100 DWPD)", "Оптимизирован для кэша"]
    },
    {
      model: "Micron 7450 PRO 7.68TB U.3",
      company: "Micron",
      capacity: "7.68 ТБ",
      interface: "NVMe PCIe 4.0",
      speed: "6800/5500 MB/s",
      formFactor: "U.3",
      avgPrice: 350000,
      specs: ["U.3 совместим с U.2", "1 DWPD", "Для ЦОД"]
    }
  ],
};







function App() {
  const [users, setUsers] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState("");
  const [showBlocks, setShowBlocks] = useState(true);
  const [isHiding, setIsHiding] = useState(false);
  const [openConfiguratorBlock, setOpenConfiguratorBlock] = useState(null);
  const [footerMoved, setFooterMoved] = useState(false);
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [modalType, setModalType] = useState(null);
  const [isClosingBlocks, setIsClosingBlocks] = useState(false);
  const [isHeaderClosing, setIsHeaderClosing] = useState(false);
  const [isFooterClosing, setIsFooterClosing] = useState(false);
  const [isShowingBlocks, setIsShowingBlocks] = useState(false);
  const [currentMode, setCurrentMode] = useState('game');

  // Состояние для выбранных комплектующих
  const [selectedComponents, setSelectedComponents] = useState({
    CPU: null,
    GPU: null,
    MB: null,
    RAM: [],
    PSU: null,
    SSD: null,
  });

  const handleSelectComponentItem = (component, category) => {
    if (category === "ОЗУ") {
      const { MB, RAM } = selectedComponents;
      const maxKits = MB?.ramSlots ? MB.ramSlots / 2 : 2;
      if (RAM.length >= maxKits) {
        alert(`Материнская плата имеет ${MB?.ramSlots || 'неизвестное количество'} слотов, что позволяет установить не более ${maxKits} набор(а/ов) ОЗУ.`);
        return;
      }
      if (MB && component.ddr !== MB.ddr) {
        alert(`Материнская плата (${MB.model}) поддерживает только память типа ${MB.ddr}. Выбранный модуль (${component.model}) имеет тип ${component.ddr}.`);
        return;
      }
      setSelectedComponents(prev => ({ ...prev, RAM: [...prev.RAM, component] }));
    } else {
      setSelectedComponents(prev => ({ ...prev, [category]: component }));
    }
  };

  const handleRemoveRam = (indexToRemove) => {
    setSelectedComponents(prev => ({
      ...prev,
      RAM: prev.RAM.filter((_, idx) => idx !== indexToRemove),
    }));
  };

  const handleComponentSelect = (componentName) => {
    setSelectedComponent(componentName);
  };

  // Открытие конфигуратора с заданным режимом
  const openConfigurator = (mode) => {
    if (isHiding) return;
    setCurrentMode(mode);
    setIsHiding(true);
    setFooterMoved(true);
    setTimeout(() => {
      setShowBlocks(false);
      setIsHiding(false);
    }, 1000);
  };

  const handleOpenFromConfigBlock = (mode) => {
    openConfigurator(mode);
    setOpenConfiguratorBlock(mode);
  };

  const handleOpenConfiguratorFromNav = () => {
    openConfigurator('game'); // по умолчанию Game
    setOpenConfiguratorBlock("nav");
  };

  const handleCloseConfigurator = () => {
    if (isClosingBlocks) return;
    setIsClosingBlocks(true);
    setIsHeaderClosing(true);
    setIsFooterClosing(true);
    setTimeout(() => {
      setShowBlocks(true);
      setOpenConfiguratorBlock(null);
      setFooterMoved(false);
      setSelectedComponent(null);
      setIsClosingBlocks(false);
      setIsHeaderClosing(false);
      setIsFooterClosing(false);
      setSelectedComponents({ CPU: null, GPU: null, MB: null, RAM: [], PSU: null, SSD: null });
      setIsShowingBlocks(true);
      setTimeout(() => setIsShowingBlocks(false), 500);
    }, 3000);
  };

  // Обработчики аутентификации
  const openLoginModal = () => setModalType("login");
  const openRegisterModal = () => setModalType("register");
  const closeModal = () => setModalType(null);

  const handleRegister = (username, password, setError) => {
    if (!username.trim() || !password.trim()) {
      setError("Заполните все поля");
      return;
    }
    if (users.some((user) => user.username === username)) {
      setError("Пользователь с таким именем уже существует");
      return;
    }
    setUsers([...users, { username, password }]);
  };

  const handleLogin = (username, password, setError) => {
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      setIsLoggedIn(true);
      setCurrentUser(user.username);
    } else {
      setError("Неверное имя пользователя или пароль");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser("");
  };

  const handleClearComponents = () => {
    setSelectedComponents({ CPU: null, GPU: null, MB: null, RAM: [], PSU: null, SSD: null });
  };

  const handleSwitchMode = (mode) => {
    setCurrentMode(mode);
    setSelectedComponent(null);
  };

  return (
    <div className="app">
      <Header
        openBlock={openConfiguratorBlock}
        isHeaderClosing={isHeaderClosing}
        users={users}
        isLoggedIn={isLoggedIn}
        currentUser={currentUser}
        onRegister={handleRegister}
        onLogin={handleLogin}
        onLogout={handleLogout}
        onOpenConfigurator={handleOpenConfiguratorFromNav}
        onOpenLogin={openLoginModal}
        onOpenRegister={openRegisterModal}
        onCloseConfigurator={handleCloseConfigurator}
      />
      <main className="main-content">
        {showBlocks ? (
          <>
            <ConfigBlock
              name="game"
              img="/assets/2.jpg"
              direction="left"
              isHiding={isHiding}
              isShowing={isShowingBlocks}
              onOpen={() => handleOpenFromConfigBlock('game')}
            />
            <ConfigBlock
              name="work"
              img="/assets/1.jpg"
              direction="right"
              isHiding={isHiding}
              isShowing={isShowingBlocks}
              onOpen={() => handleOpenFromConfigBlock('work')}
            />
          </>
        ) : (
          <>
            <BlockAllC
              openBlock={openConfiguratorBlock}
              isClosing={isClosingBlocks}
              onSelectComponent={handleComponentSelect}
            />
            <BlockInfoC
              openBlock={openConfiguratorBlock}
              isClosing={isClosingBlocks}
              selectedComponents={selectedComponents}
              onRemoveRam={handleRemoveRam}
            />
            <BlockHelp
              openBlock={openConfiguratorBlock}
              isClosing={isClosingBlocks}
              selectedComponent={selectedComponent}
              selectedComponents={selectedComponents}
              onClearComponents={handleClearComponents}
              onSwitchMode={handleSwitchMode}
            />
            <BlockListC
              openBlock={openConfiguratorBlock}
              isClosing={isClosingBlocks}
              selectedComponent={selectedComponent}
              selectedComponents={selectedComponents}
              onSelectComponentItem={handleSelectComponentItem}
              componentsData={currentMode === 'game' ? gameComponents : workComponents}
            />
          </>
        )}
      </main>
      <footer className={`site-footer ${footerMoved && !isFooterClosing ? "fade-out" : ""} ${isFooterClosing ? "footer-animation-reverse" : ""}`}>
        <div className="footer-content">
          <p>© 2026 PC Configurator. Все права защищены.</p>
          <p className="user-count">Зарегистрировано пользователей: <span>{users.length}</span></p>
        </div>
      </footer>
      {modalType && <AuthModal type={modalType} onClose={closeModal} onRegister={handleRegister} onLogin={handleLogin} />}
    </div>
  );
}

export default App;