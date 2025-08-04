import Logo from '@/@core/svg/Logo';
import React, { forwardRef } from 'react';

const InvoiceDesign = forwardRef(({ invoiceData } : any, ref) => {
  const {
    customer,
    customerAddress,
    orderTransactions,
    service,
    procedures,
    totalAmount,
    netTotalAmount,
    payedAmount,
    dueAmount,
    visitDate,
    visitTime,
    provider,
  } = invoiceData;

  return (
    <div
      style={{
        padding: '20px',
        fontFamily: 'Arial, sans-serif',
        color: 'black',
        width: '595pt',
        border: '1px solid #ddd',
        borderRadius: '8px',
        backgroundColor: '#fff',
      }}
    >
      {/* Header Section */}
      {/*  /> */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h1 style={{ fontWeight: '600', fontSize: '24px', marginTop: '10px' }}>Assignment Details</h1>
        <div style={{ width: '100%', height: '3px', background: 'black', margin: '10px 0' }}></div>
      </div>

      {/* Customer Information */}
      {customer && customerAddress && (
        <div>
          <h2 style={{ fontWeight: '600', fontSize: '18px' }}>Customer Information</h2>
          <div style={{ width: '50%', height: '2px', background: 'black', margin: '5px 0' }}></div>
          <p><strong>Customer Name:</strong> {customer?.user?.fullName || 'N/A'}</p>
          <p><strong>Phone:</strong> {customer?.user?.phoneExt} {customer?.user?.phone}</p>
          <p><strong>Address:</strong> {customerAddress?.buildingNumber}, {customerAddress?.street}, {customerAddress?.area?.name}, {customerAddress?.city?.name}, {customerAddress?.country?.name}</p>
        </div>
      )}

      {/* Service Details */}
      {service && (
        <div style={{ marginTop: '20px' }}>
          <h2 style={{ fontWeight: '600', fontSize: '18px' }}>Service Details</h2>
          <div style={{ width: '50%', height: '2px', background: 'black', margin: '5px 0' }}></div>
          <p><strong>Service Name:</strong> {service?.name}</p>
          <p><strong>Visit Date:</strong> {new Date(visitDate).toLocaleDateString()}</p>
          <p><strong>Visit Time:</strong> {visitTime}</p>
          <p><strong>Description:</strong> {service?.description}</p>
        </div>
      )}

      {/* Procedures Details */}
      {procedures && procedures.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h2 style={{ fontWeight: '600', fontSize: '18px' }}>Procedures Details</h2>
          <div style={{ width: '50%', height: '2px', background: 'black', margin: '5px 0' }}></div>
          {procedures.map((procedure : any, index : number) => (
            <div key={index} style={{ marginBottom: '10px' }}>
              <p><strong>Procedure Name:</strong> {procedure.name}</p>
              <p><strong>Description:</strong> {procedure.description}</p>
              <p><strong>Price:</strong> {procedure.price} KD</p>
            </div>
          ))}
        </div>
      )}

      {/* Technical Details */}
      {provider && (
        <div style={{ marginTop: '20px' }}>
          <h2 style={{ fontWeight: '600', fontSize: '18px' }}>Technical Details</h2>
          <div style={{ width: '50%', height: '2px', background: 'black', margin: '5px 0' }}></div>
          <p><strong>Technician Name:</strong> {provider?.firstName} {provider?.lastName}</p>
          <p><strong>Phone:</strong> {provider?.phoneExt} {provider?.phone}</p>
          <p><strong>Email:</strong> {provider?.email}</p>
          <p><strong>Working Days:</strong> {provider?.workingDays}</p>
        </div>
      )}

      {/* Transaction Details */}
      {orderTransactions && orderTransactions.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h2 style={{ fontWeight: '600', fontSize: '18px' }}>Transaction Details</h2>
          <div style={{ width: '50%', height: '2px', background: 'black', margin: '5px 0' }}></div>
          {orderTransactions.map((transaction : any, index : number) => (
            <div key={index} style={{ marginBottom: '10px' }}>
              <p><strong>Item:</strong> {transaction.item}</p>
              <p><strong>Fee:</strong> {transaction.fee} KD</p>
              <p><strong>Payment Method:</strong> {transaction.paymentMethod?.nameEn}</p>
              <p>
                <strong>Status:</strong> {transaction.status === 1 ? 'Paid' : 'Pending'}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Payment Summary */}
      <div style={{ marginTop: '20px', padding: '10px', border: '1px solid #ddd', borderRadius: '8px' }}>
        <h2 style={{ fontWeight: '600', fontSize: '18px' }}>Payment Summary</h2>
        <p><strong>Total Amount:</strong> {totalAmount} KD</p>
        <p><strong>Paid Amount:</strong> {payedAmount} KD</p>

      </div>

      {/* Footer Section */}
      <div style={{ textAlign: 'center', marginTop: '30px', fontSize: '12px', color: '#555' }}>
        <p>Thank you for your business!</p>
        <p>For inquiries, contact us at +965 6658 5523</p>
      </div>
    </div>
  );
});

export default InvoiceDesign;
