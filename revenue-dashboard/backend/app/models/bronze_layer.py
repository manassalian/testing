from sqlalchemy import Column, BigInteger, Text
from ..db.session import Base

class CaseData(Base):
    __tablename__ = "case_data"
    __table_args__ = {"schema": "raw_layer"}

    CaseNumber = Column(Text, primary_key=True)

    Opened_YYYYMM = Column(BigInteger)
    Resolved_YYYYMM = Column(BigInteger)
    CaseType = Column(Text)
    ServiceBusinessUnit = Column(Text)
    SalesItemNumber = Column(Text)
    SalesItemName = Column(Text)
    Status = Column(Text)
    ContactChannel = Column(Text)
    MasterdataCode = Column(Text)
    Account_Name = Column(Text)

