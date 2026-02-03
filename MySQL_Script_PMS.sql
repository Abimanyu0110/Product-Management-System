CREATE DATABASE `productManagementSystem`;

USE productManagementSystem;

CREATE TABLE admins (
	id INT PRIMARY KEY AUTO_INCREMENT,
    firstName VARCHAR(50) NOT NULL,
    lastName VARCHAR(50) NOT NULL,
    email VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE products (
	id INT PRIMARY KEY AUTO_INCREMENT,
    itemCode VARCHAR(50) NOT NULL UNIQUE,
    itemName VARCHAR(200) NOT NULL UNIQUE,
    mrp DECIMAL(10,2) NOT NULL,
    buyingPrice DECIMAL(10,2) NOT NULL,
    sellingPrice DECIMAL(10,2) NOT NULL,
	quantity INT UNSIGNED DEFAULT 0,
    status TINYINT NOT NULL DEFAULT 1,
    
    createdBy INT NOT NULL,
    updatedBy INT NULL,
    
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
    
    CONSTRAINT fk_products_created_by
        FOREIGN KEY (createdBy) REFERENCES admins(id),

    CONSTRAINT fk_products_updated_by
        FOREIGN KEY (updatedBy) REFERENCES admins(id)
);