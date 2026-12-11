
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { CreateDoctorDto } from './dto/create-doctor.dto'
import { UpdateDoctorDto } from './dto/update-doctor.dto'

@Injectable()
export class DoctorsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  // CREATE: Add a doctor
  create(createDoctorDto: CreateDoctorDto) {
    return this.prisma.doctor.create({
      data: {
        name: createDoctorDto.name,
        specialty: createDoctorDto.specialty,
        bio: createDoctorDto.bio,
      },
    })
  }

  // READ: Get all doctors
  findAll() {
    return this.prisma.doctor.findMany({
      orderBy: {
        id: 'asc',
      },
    })
  }

  // READ: Get one doctor by ID
  async findOne(id: number) {
    const doctor = await this.prisma.doctor.findUnique({
      where: { id },
    })

    if (!doctor) {
      throw new NotFoundException(
        `Doctor with ID ${id} not found`,
      )
    }

    return doctor
  }

  // UPDATE: Modify a doctor
  async update(
    id: number,
    updateDoctorDto: UpdateDoctorDto,
  ) {
    await this.findOne(id)

    return this.prisma.doctor.update({
      where: { id },
      data: {
        name: updateDoctorDto.name,
        specialty: updateDoctorDto.specialty,
        bio: updateDoctorDto.bio,
      },
    })
  }

  // DELETE: Remove a doctor
  async remove(id: number) {
    await this.findOne(id)

    return this.prisma.doctor.delete({
      where: { id },
    })
  }
}
