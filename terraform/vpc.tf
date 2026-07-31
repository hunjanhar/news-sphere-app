resource "aws_vpc" "news_sphere_vpc" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_support   = true
  enable_dns_hostnames = true
  tags                 = { Name = "news-sphere-vpc" }
}

resource "aws_subnet" "news_sphere_subnet" {
  vpc_id                  = aws_vpc.news_sphere_vpc.id
  cidr_block              = "10.0.1.0/24"
  availability_zone       = "ap-south-1a"
  map_public_ip_on_launch = true
  tags                    = { Name = "news-sphere-public-subnet" }
}

resource "aws_subnet" "rds_private_subnet_a" {
  vpc_id                  = aws_vpc.news_sphere_vpc.id
  cidr_block              = "10.0.2.0/24"
  availability_zone       = "ap-south-1a"
  map_public_ip_on_launch = false
  tags                    = { Name = "rds-private-subnet-a" }
}

resource "aws_subnet" "rds_private_subnet_b" {
  vpc_id                  = aws_vpc.news_sphere_vpc.id
  cidr_block              = "10.0.3.0/24"
  availability_zone       = "ap-south-1b"
  map_public_ip_on_launch = false 
  tags                    = { Name = "rds-private-subnet-b" }
}

resource "aws_internet_gateway" "news_sphere_igw" {
  vpc_id = aws_vpc.news_sphere_vpc.id
  tags   = { Name = "news_sphere_igw" }
}

resource "aws_route_table" "news_sphere_rt" {
  vpc_id = aws_vpc.news_sphere_vpc.id
  route {
    cidr_block = "0.0.0.0/0"
    gateway_id = aws_internet_gateway.news_sphere_igw.id
  }
  tags = { Name = "news-sphere-route-table" }
}

resource "aws_route_table_association" "news_sphere_rta" {
  subnet_id      = aws_subnet.news_sphere_subnet.id
  route_table_id = aws_route_table.news_sphere_rt.id
}