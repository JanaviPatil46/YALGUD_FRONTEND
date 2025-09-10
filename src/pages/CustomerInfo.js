// CustomerInfo.jsx
import React from 'react';
import { useParams } from 'react-router-dom';
import { rows } from '../internals/data/rows'; // your orders data
import { Typography, Box } from '@mui/material';
import { useLanguage } from '../context/LanguageContext';

const CustomerInfo = () => {
  const { data } = useParams(); // data is customerId from the route
  const { language } = useLanguage();

  const customerId = parseInt(data, 10);

  // Get all orders for this customer
  const customerOrders = rows.filter(row => row.customerId === customerId);

  if (!customerOrders.length) {
    return <Typography variant="h6" mt={2}>Customer not found</Typography>;
  }

  const customerName = customerOrders[0].customerName[language];

  return (
    <Box sx={{
        width: "100%",
        maxWidth: { sm: "100%", md: "1700px" },
        flexGrow: 1,
      
       
      }}>
      <Typography variant="h4" mb={2}>{customerName}</Typography>
      <Typography variant="h6" mb={1}>Orders:</Typography>
      {customerOrders.map(order => (
        <Box key={order.id} mb={2} p={1} sx={{ border: '1px solid #ccc', borderRadius: 1 }}>
          <Typography><strong>Order Number:</strong> {order.orderNumber}</Typography>
          <Typography><strong>Product:</strong> {order.product[language]}</Typography>
          <Typography><strong>Quantity:</strong> {order.quantity}</Typography>
          <Typography><strong>Total:</strong> ₹{order.total}</Typography>
          <Typography><strong>Status:</strong> {order.status[language]}</Typography>
          <Typography><strong>Order Date:</strong> {order.orderDate}</Typography>
        </Box>
      ))}
    </Box>
  );
};

export default CustomerInfo;
