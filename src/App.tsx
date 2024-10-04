// import { Autocomplete, AutocompleteItem, Button, ScrollShadow, Spinner, Tooltip, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure, Accordion, AccordionItem } from '@nextui-org/react'
// import axios from 'axios'
import { useState, useRef, useEffect } from 'react'

import { Checkbox, Button, Textarea } from '@nextui-org/react'

function makeString(arr: string[]) {
	if (arr.length === 1) return arr[0];
	const firsts = arr.slice(0, arr.length - 1);
	const last = arr[arr.length - 1];
	return firsts.join(', ') + ' and ' + last;
}

function App() {
	const [isP1Satisfied, setIsP1Satisfied] = useState(false)
	const [isP2Satisfied, setIsP2Satisfied] = useState(false)
	const [isP3Satisfied, setIsP3Satisfied] = useState(false)
	const [isP4Satisfied, setIsP4Satisfied] = useState(false)

	const [answer, setAnswer] = useState('')

	const textAreaRef = useRef<HTMLTextAreaElement>(null)

	useEffect(() => {

		// {isP1Satisfied ? 'Property 1 is satisfied; matrix have leading 1\n' : 'Property 1 is violated; matrix donesn\'t have leading 1\n'}
		// {isP2Satisfied ? 'Property 2 is satisfied; all row that has only 0 are at the bottom\n' : 'Property 2 is violated; there is a row that has only 0 but not at the bottom\n'}
		// {isP3Satisfied ? 'Property 3 is satisfied; leading 1 in each row is to the right of the leading 1 in the row above\n' : 'Property 3 is violated; leading 1 in each row is not to the right of the leading 1 in the row above\n'}
		// {isP4Satisfied ? 'Property 4 is satisfied; all entries in the column above a leading 1 are 0\n' : 'Property 4 is violated; there is an entry in the column above a leading 1 that is not 0\n'}

		// {
		// 	isP1Satisfied && isP2Satisfied && isP3Satisfied && isP4Satisfied ?
		// 		'The matrix is in reduce row echelon form\n' :
		// 		isP1Satisfied && isP2Satisfied && isP3Satisfied ?
		// 			'The matrix is in row echelon form\n' :
		// 			'The matrix is not in row echelon form\n'
		// }

		const vioatedProperty = []
		const answer = []
		if (isP1Satisfied) {
			answer.push('Property 1 is satisfied; matrix have leading 1')
		} else {
			answer.push('Property 1 is violated; matrix donesn\'t have leading 1')
			vioatedProperty.push('1')
		}

		if (isP2Satisfied) {
			answer.push('Property 2 is satisfied; all row that has only 0 are at the bottom')
		} else {
			answer.push('Property 2 is violated; there is a row that has only 0 but not at the bottom')
			vioatedProperty.push('2')
		}

		if (isP3Satisfied) {
			answer.push('Property 3 is satisfied; leading 1 in each row is to the right of the leading 1 in the row above')
		} else {
			answer.push('Property 3 is violated; leading 1 in each row is not to the right of the leading 1 in the row above')
			vioatedProperty.push('3')
		}

		if (isP4Satisfied) {
			answer.push('Property 4 is satisfied; all entries in the column above a leading 1 are 0')
		} else {
			answer.push('Property 4 is violated; there is an entry in the column above a leading 1 that is not 0')
			// vioatedProperty.push('4')
		}

		if (isP1Satisfied && isP2Satisfied && isP3Satisfied && isP4Satisfied) {
			answer.push('The matrix is in reduce row echelon form because it satisfied all properties')
		} else if (isP1Satisfied && isP2Satisfied && isP3Satisfied) {
			answer.push('The matrix is in row echelon form but not in reduce row echelon form because it satisfied properties 1, 2 and 3 but violated property 4')
		} else {
			answer.push(`The matrix is not in row echelon form because it violated property ${makeString(vioatedProperty)}`)
		}

		setAnswer(answer.join('\n'))
	}, [isP1Satisfied, isP2Satisfied, isP3Satisfied, isP4Satisfied])

	return (
		<div className="text-white">
			<div>
				<Checkbox
					checked={isP1Satisfied}
					onChange={() => setIsP1Satisfied(!isP1Satisfied)}
				>
					Satisified P1
				</Checkbox>
				<Checkbox
					checked={isP2Satisfied}
					onChange={() => setIsP2Satisfied(!isP2Satisfied)}
				>
					Satisified P2
				</Checkbox>
				<Checkbox
					checked={isP3Satisfied}
					onChange={() => setIsP3Satisfied(!isP3Satisfied)}
				>
					Satisified P3
				</Checkbox>
				<Checkbox
					checked={isP4Satisfied}
					onChange={() => setIsP4Satisfied(!isP4Satisfied)}
				>
					Satisified P4
				</Checkbox>
			</div>

			<Textarea
				ref={textAreaRef}
				value={answer}
			>
			</Textarea>

			<Button
				onClick={() => {
					if (textAreaRef.current) {
						textAreaRef.current.select()
						document.execCommand('copy')
					}
				}}
			>
				Copy
			</Button>
		</div>
	)
}

export default App
