export const KAFKA_TOPICS = {
  PRODUCT_CREATED: 'product.created',
  ORDER_CREATED: 'order.created',
  INVENTORY_RESERVED: 'inventory.reserved',
  INVENTORY_REJECTED: 'inventory.rejected',
  PAYMENT_SUCCEEDED: 'payment.succeeded',
  PAYMENT_FAILED: 'payment.failed',
  NOTIFICATION_SEND: 'notification.send',
} as const;

export const KAFKA_CLIENT_IDS = {
  PRODUCT: 'product-service',
  ORDER: 'order-service',
  INVENTORY: 'inventory-service',
  PAYMENT: 'payment-service',
  NOTIFICATION: 'notification-service',
  GATEWAY: 'api-gateway',
} as const;
