import { useParams, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { Container, Box, Typography, Button, Grid, Chip } from "@mui/material";
import "./productdetails.css";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    fetchProduct();
  }, [id]);

  if (!product) return <div>Loading...</div>;

  return (
    <Container className="detail-container">
      <Button
        variant="outlined"
        onClick={() => navigate("/products")}
        className="back-button"
      >
        ← Quay lại
      </Button>

      <Grid container spacing={4} className="detail-content">
        <Grid item xs={12} md={6}>
          <img
            src={product.thumbnail}
            alt={product.title}
            className="detail-image"
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="h3" className="detail-title">
            {product.title}
          </Typography>

          <Box className="detail-price-section">
            <Typography variant="h4" className="detail-price">
              ${product.price}
            </Typography>
            {product.discountPercentage > 0 && (
              <Chip
                label={`-${Math.round(product.discountPercentage)}%`}
                color="error"
                className="detail-discount"
              />
            )}
          </Box>

          <Box className="detail-rating">
            <Typography variant="body1">{product.rating}</Typography>
          </Box>

          <Typography variant="h6" className="detail-section-title">
            Mô tả sản phẩm:
          </Typography>
          <Typography variant="body1" className="detail-description">
            {product.description}
          </Typography>

          <Box className="detail-info">
            <Typography variant="body1">
              <strong>Brand:</strong> {product.brand}
            </Typography>
            <Typography variant="body1">
              <strong>Category:</strong> {product.category}
            </Typography>
            <Typography variant="body1">
              <strong>Stock:</strong> {product.stock} sản phẩm
            </Typography>
            <Typography variant="body1">
              <strong>SKU:</strong> {product.sku}
            </Typography>
            <Typography variant="body1" color="success.main">
              <strong>Còn hàng</strong>
            </Typography>
          </Box>

          <Box className="detail-actions">
            <Button variant="contained" color="primary" size="large">
              Thêm vào giỏ hàng
            </Button>
            <Button variant="outlined" size="large">
              Mua ngay
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
