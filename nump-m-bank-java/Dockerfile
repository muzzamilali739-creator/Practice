
# Build the Java application
FROM maven:3.9.9-eclipse-temurin-21 AS build

WORKDIR /app
COPY . .
RUN mvn --batch-mode --no-transfer-progress -DskipTests package

# Run the application with Java 21
FROM eclipse-temurin:21-jre

WORKDIR /app

COPY --from=build /app/target/nump-m-bank-1.0.0.jar ./nump-m-bank.jar
COPY --from=build /app/dist ./dist
COPY --from=build /app/drizzle ./drizzle
COPY --from=build /app/docs ./docs
# Needed by the admin's "Source code" download
COPY --from=build /app/src ./src
COPY --from=build /app/pom.xml /app/README.md ./
# PostgreSQL SSL root certificate
COPY --from=build /app/nump-m-data-gxhoi-ca.crt ./nump-m-data-gxhoi-ca.crt

ENV HOST=0.0.0.0
ENV PORT=8080

EXPOSE 8080

CMD ["java", "-jar", "nump-m-bank.jar"]
