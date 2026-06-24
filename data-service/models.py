from sqlalchemy import Column, Integer, String, Float, DateTime
from datetime import datetime
from database import Base


class Route(Base):
    __tablename__ = "routes"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    zone = Column(String, nullable=False)
    schedule = Column(String, nullable=False)
    vehicle = Column(String, nullable=False)
    driver = Column(String, nullable=False)
    monitor = Column(String, nullable=False)
    students = Column(Integer, nullable=False)


class Vehicle(Base):
    __tablename__ = "vehicles"

    id = Column(Integer, primary_key=True, index=True)
    plate = Column(String, nullable=False)
    type = Column(String, nullable=False)
    capacity = Column(Integer, nullable=False)
    status = Column(String, nullable=False)


class Driver(Base):
    __tablename__ = "drivers"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    license = Column(String, nullable=False)
    route = Column(String, nullable=False)


class Monitor(Base):
    __tablename__ = "monitors"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    shift = Column(String, nullable=False)
    route = Column(String, nullable=False)


class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    school = Column(String, nullable=False)
    guardian = Column(String, nullable=False)
    route = Column(String, nullable=False)


class AnalysisRecord(Base):
    __tablename__ = "analysis_records"

    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String, nullable=False)
    persons_detected = Column(Integer, nullable=False)
    backpacks_detected = Column(Integer, nullable=False)
    occupancy_estimation = Column(String, nullable=False)
    generated_event = Column(String, nullable=False)
    average_confidence = Column(Float, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)