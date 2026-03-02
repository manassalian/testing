FROM python:3.14.3-slim-bookworm

# Set environment variables
# ENV PYTHONDONTWRITEBYTECODE 1
# ENV PYTHONUNBUFFERED 1

# Set the working directory
WORKDIR /app

# Install system dependencies
# RUN apt-get update && apt-get install -y \
#     build-essential \
#     gcc \
#     libpq-dev \
#     && rm -rf /var/lib/apt/lists/*

# Create log directory and set permissions
RUN mkdir -p /app/logs && chmod -R 777 /app/logs

# Install Python dependencies
COPY requirements.txt /app/
RUN pip install --no-cache-dir -r requirements.txt

# Copy the application code
COPY . /app/

# Expose the port the app runs on
EXPOSE 8000

# Add a non-root user and set permissions
RUN useradd -m sasha_user && chown -R sasha_user:sasha_user /app
USER sasha_user

# Run the application
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "2", "--timeout-keep-alive", "1800"]
