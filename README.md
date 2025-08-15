# 🎨 Art Selling Platform

A full-stack web application for listing and selling art pieces, built with Spring Boot backend and React frontend.

## ✨ Features

### 🎭 User Features

- **Browse Artworks**: Explore a curated collection of unique art pieces
- **Search & Filter**: Find artworks by category, medium, price range, and keywords
- **Artwork Details**: View comprehensive information, images, and artist details
- **Rating & Reviews**: Rate artworks and leave detailed reviews
- **Shopping Cart**: Add artworks to cart and manage quantities
- **Secure Checkout**: Complete purchases with secure payment processing
- **Order History**: Track your orders and their status
- **User Profile**: Manage personal information and preferences

### 👨‍💼 Admin Features

- **Dashboard**: View metrics, orders, and revenue analytics
- **Artwork Management**: Add, edit, and delete artworks
- **Inventory Control**: Manage stock levels and pricing
- **Order Management**: Process and update order statuses
- **User Management**: Moderate user accounts and reviews
- **Content Moderation**: Review and approve user-generated content

## 🛠️ Tech Stack

### Backend

- **Framework**: Spring Boot 3.2.0
- **Database**: MySQL 8.0
- **Security**: Spring Security with JWT
- **ORM**: Spring Data JPA with Hibernate
- **File Upload**: Multipart file handling
- **Validation**: Bean Validation API

### Frontend

- **Framework**: React 18.2.0
- **Styling**: Tailwind CSS 3.3.3
- **UI Components**: Custom components with Tailwind
- **State Management**: React Context + Zustand
- **Routing**: React Router DOM 6.3.0
- **HTTP Client**: Axios
- **Animations**: Framer Motion
- **Forms**: React Hook Form
- **Notifications**: React Hot Toast

## 🚀 Quick Start

### Prerequisites

- Java 17 or higher
- Node.js 16 or higher
- MySQL 8.0 or higher
- Maven 3.6 or higher

### Backend Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd art-selling-platform/backend
   ```

2. **Configure Database**

   - Create a MySQL database named `art_platform`
   - Update `src/main/resources/application.properties` with your database credentials

3. **Run the application**
   ```bash
   mvn spring-boot:run
   ```
   The backend will start on `http://localhost:8080`

### Frontend Setup

1. **Navigate to frontend directory**

   ```bash
   cd ../frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```
   The frontend will start on `http://localhost:3000`

## 📁 Project Structure

```
art-selling-platform/
├── backend/                          # Spring Boot application
│   ├── src/main/java/com/artplatform/
│   │   ├── config/                  # Configuration classes
│   │   ├── controller/              # REST controllers
│   │   ├── dto/                     # Data transfer objects
│   │   ├── entity/                  # JPA entities
│   │   ├── repository/              # Data access layer
│   │   ├── security/                # Security configuration
│   │   └── service/                 # Business logic
│   ├── src/main/resources/          # Configuration files
│   └── pom.xml                      # Maven dependencies
├── frontend/                         # React application
│   ├── src/
│   │   ├── components/              # Reusable components
│   │   ├── contexts/                # React contexts
│   │   ├── pages/                   # Page components
│   │   ├── services/                # API services
│   │   └── utils/                   # Utility functions
│   ├── package.json                 # Node dependencies
│   └── tailwind.config.js           # Tailwind configuration
└── README.md                        # Project documentation
```

## 🔐 Authentication & Security

- **JWT-based Authentication**: Secure token-based authentication
- **Role-based Access Control**: User and Admin roles with different permissions
- **Password Hashing**: BCrypt encryption for secure password storage
- **CORS Configuration**: Proper cross-origin resource sharing setup
- **Input Validation**: Comprehensive validation on both frontend and backend

## 🎨 Artwork Management

### Categories

- Painting, Sculpture, Photography, Digital Art, Print, Drawing, Mixed Media, Other

### Mediums

- Oil, Acrylic, Watercolor, Charcoal, Pencil, Ink, Clay, Bronze, Marble, etc.

### Features

- High-quality image uploads
- Detailed artwork information
- Artist attribution
- Pricing and inventory management
- Featured artwork highlighting

## 🛒 Shopping Experience

- **Shopping Cart**: Add/remove items, update quantities
- **Secure Checkout**: Multiple payment options
- **Order Tracking**: Real-time order status updates
- **Email Notifications**: Order confirmations and updates

## 📱 Responsive Design

- **Mobile-first approach**: Optimized for all device sizes
- **Modern UI/UX**: Clean, intuitive interface design
- **Accessibility**: WCAG compliant design patterns
- **Performance**: Optimized loading and smooth animations

## 🔧 Configuration

### Environment Variables

```bash
# Backend
SPRING_DATASOURCE_URL=jdbc:mysql://localhost:3306/art_platform
SPRING_DATASOURCE_USERNAME=your_username
SPRING_DATASOURCE_PASSWORD=your_password
JWT_SECRET=your_jwt_secret_key

# Frontend
REACT_APP_API_URL=http://localhost:8080/api
```

### Database Configuration

The application will automatically create the database schema on first run. Make sure your MySQL user has the necessary permissions.

## 🚀 Deployment

### Backend Deployment

1. Build the JAR file: `mvn clean package`
2. Deploy to your preferred hosting platform (AWS, Heroku, etc.)
3. Configure environment variables for production

### Frontend Deployment

1. Build the production bundle: `npm run build`
2. Deploy the `build` folder to your hosting platform
3. Configure the API endpoint for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](issues) page for existing solutions
2. Create a new issue with detailed information
3. Contact the development team

## 🔮 Future Enhancements

- **Advanced Search**: AI-powered artwork recommendations
- **Social Features**: User galleries and sharing
- **Mobile App**: Native iOS and Android applications
- **Analytics**: Advanced reporting and insights
- **Multi-language**: Internationalization support
- **AR Preview**: Augmented reality artwork visualization

---

**Built with ❤️ by the ArtGallery Team**
