package main

import (
	"fmt"
	"net/http"
	"strconv"
	"github.com/gin-gonic/gin"
)

type Product struct {
	ID       string  `json:"id"`
	Name     string  `json:"name"`
	Price    float64 `json:"price"`
	Category string  `json:"category"`
}

// In-memory product list
var products = []Product{
	{ID: "1", Name: "Samsung Galaxy S23", Price: 27000000, Category: "Electronics"},
	{ID: "2", Name: "Iphone 16 Pro", Price: 22000000, Category: "Electronics"},
	{ID: "3", Name: "Vans Skate Pro", Price: 1600000, Category: "Apparel"},
}

func main() {
	router := gin.Default()

	// get all products
	router.GET("/api/products", func(c *gin.Context) {
		c.JSON(http.StatusOK, products)
	})

	// get a product by ID
	router.GET("/api/products/:id", func(c *gin.Context) {
		id := c.Param("id")
		for _, product := range products {
			if product.ID == id {
				c.JSON(http.StatusOK, product)
				return
			}
		}
		c.JSON(http.StatusNotFound, gin.H{"error": "Product not found"})
	})

	// create a new product
	router.POST("/api/products", func(c *gin.Context) {
		var newProduct Product
		if err := c.ShouldBindJSON(&newProduct); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		newProduct.ID = strconv.Itoa(lastID(products))

		products = append(products, newProduct)
		c.JSON(http.StatusCreated, newProduct)
	})

	// update a product
	router.PUT("/api/products/:id", func(c *gin.Context) {
		id := c.Param("id")
		var updatedProduct Product
		if err := c.ShouldBindJSON(&updatedProduct); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		fmt.Println(updatedProduct)

		for i, product := range products {
			if product.ID == id {
				updatedProduct.ID = id
				products[i] = updatedProduct
				c.JSON(http.StatusOK, updatedProduct)
				return
			}
		}
		c.JSON(http.StatusNotFound, gin.H{"error": "Product not found"})
	})

	// delete a product
	router.DELETE("/api/products/:id", func(c *gin.Context) {
		id := c.Param("id")
		for i, product := range products {
			if product.ID == id {
				products = append(products[:i], products[i+1:]...)
				c.JSON(http.StatusOK, gin.H{"message": "Product deleted"})
				return
			}
		}
		c.JSON(http.StatusNotFound, gin.H{"error": "Product not found"})
	})

	// run server
	router.Run(":8080")
}

func lastID(product []Product) int {
	id := product[len(product)-1].ID
	lastID, _ := strconv.Atoi(id)
	nextID := lastID + 1

	return nextID
}
