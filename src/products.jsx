import {
  Container,
  Grid,
  Card,
  CardMedia,
  Typography,
  CardContent,
  Box,
  TextField,
  Tabs,
  Tab,
  Button,
} from "@mui/material";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import "./products.css";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();
        setProducts(data.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div>
      <Box className="header">
        <Container>
          <Box className="header-content">
            <Typography variant="h4" className="logo">
              MyShop
            </Typography>

            <TextField
              placeholder="Tìm kiếm sản phẩm..."
              variant="outlined"
              size="small"
              className="search-bar"
            />

            <Box className="header-info">
              <Box>
                <Typography variant="body2">Hotline</Typography>
                <Typography variant="h6">1900 0323</Typography>
              </Box>
              <Button variant="contained">Giỏ hàng</Button>
            </Box>
          </Box>
        </Container>
      </Box>

      <Box className="category-section">
        <Container>
          <Tabs
            value={selectedCategory}
            onChange={(e, newValue) => setSelectedCategory(newValue)}
            variant="scrollable"
            scrollButtons="auto"
          >
            <Tab label="TẤT CẢ SẢN PHẨM" />
            <Tab label="LAPTOP" />
            <Tab label="SMARTPHONE" />
            <Tab label="BEAUTY" />
            <Tab label="FURNITURE" />
            <Tab label="GROCERIES" />
          </Tabs>
        </Container>
      </Box>

      <Container className="container">
        <Typography variant="h4" className="section-title">
          TOP SẢN PHẨM
        </Typography>

        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid item xs={12} sm={6} md={3} key={product.id}>
              <Card
                className="product-card"
                onClick={() => navigate(`/products/${product.id}`)}
                sx={{ cursor: "pointer" }}
              >
                <CardMedia
                  component="img"
                  image={product.thumbnail}
                  alt={product.title}
                  sx={{
                    height: "200px",
                    objectFit: "cover",
                    width: "100%",
                  }}
                />

                <CardContent>
                  <Typography variant="h7" className="product-title">
                    {product.title}
                  </Typography>

                  <Box className="product-info">
                    <Typography variant="h7" className="product-price">
                      ${product.price}
                    </Typography>
                  </Box>

                  <Typography variant="body2" className="product-brand">
                    Brand: {product.brand}
                  </Typography>

                  <Box className="product-rating">
                    <Typography variant="body2" component="span">
                      ⭐⭐⭐⭐⭐
                    </Typography>
                    <Typography variant="body2" component="span">
                      ({product.rating})
                    </Typography>
                  </Box>

                  <Box className="stock-status">
                    <Typography variant="body2" color="success.main">
                      Còn hàng
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </div>
  );
}
