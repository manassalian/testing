from pydantic import BaseModel


class DateResponse(BaseModel):
    date_key: int
    year: int
    month: int
    quarter: int

    class Config:
        orm_mode = True
